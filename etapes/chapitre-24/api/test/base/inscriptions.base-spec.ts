import type { INestApplication } from '@nestjs/common';
import request from 'supertest';
import type { App } from 'supertest/types.js';
import { InscriptionsService } from '../../src/inscriptions/inscriptions.service.js';
import { creerApplication, ouvrirBase, remettreAZero } from './preparation.js';

describe('Inscriptions (HTTP et PostgreSQL)', () => {
  let app: INestApplication<App>;
  const base = ouvrirBase();

  beforeAll(async () => {
    app = await creerApplication(base);
  });
  beforeEach(() => remettreAZero(base));
  afterAll(() => app.close());

  const inscrire = (sessionId: string, apprenantId: string) =>
    request(app.getHttpServer())
      .post(`/sessions/${sessionId}/inscriptions`)
      .send({ apprenantId });

  it('enregistre une inscription et compte la place', async () => {
    const reponse = await inscrire('s2', 'a5');

    expect(reponse.status).toBe(201);
    expect(reponse.body).toEqual({
      id: expect.any(String),
      sessionId: 's2',
      apprenantId: 'a5',
      statut: 'active',
    });
    const sessions = await request(app.getHttpServer()).get(
      '/formations/f1/sessions',
    );
    expect(sessions.body[1]).toMatchObject({ id: 's2', placesRestantes: 0 });
  });

  it('accepte provisoirement une adresse de courriel', async () => {
    expect((await inscrire('s3', 'A5@centre.example')).status).toBe(201);
  });

  it.each([
    ['s9', 'a5', 404, 'session-inconnue'],
    ['s1', 'a5', 409, 'session-commencee'],
    ['s2', 'a1', 409, 'deja-inscrit'],
    ['s2', 'a9', 422, 'apprenant-inconnu'],
  ])('refuse %s à %s : %i %s', async (session, apprenant, statut, motif) => {
    const reponse = await inscrire(session, apprenant);

    expect(reponse.status).toBe(statut);
    expect(reponse.body.motif).toBe(motif);
  });

  it('refuse une session complète (R1)', async () => {
    await inscrire('s2', 'a5');
    const reponse = await inscrire('s2', 'u1');

    expect(reponse.body.motif).toBe('session-complete');
  });

  it('ne donne la dernière place qu’une fois', async () => {
    const candidats = Array.from({ length: 20 }, (_, i) => `c${i}`);
    await base.orm.public.Utilisateur.createAll(
      candidats.map((id) => ({
        id,
        nom: id,
        courriel: `${id}@centre.example`,
      })),
    );
    const service = app.get(InscriptionsService);

    const demandes = await Promise.allSettled(
      candidats.map((id) => service.inscrire('s2', id)),
    );

    const acceptees = demandes.filter((d) => d.status === 'fulfilled');
    expect(acceptees).toHaveLength(1);
  });

  it('n’inscrit pas deux fois la même personne au même instant (R2)', async () => {
    const reponses = await Promise.all([
      inscrire('s3', 'a5'),
      inscrire('s3', 'a5'),
    ]);

    expect(reponses.map((r) => r.status).toSorted((a, b) => a - b)).toEqual([
      201, 409,
    ]);
  });
});
