import { setTimeout as attendre } from 'node:timers/promises';
import type { INestApplication } from '@nestjs/common';
import request from 'supertest';
import type { App } from 'supertest/types.js';
import { InscriptionsService } from '../../src/inscriptions/inscriptions.service.js';
import { enTete } from '../connecter.js';
import { creerApplication, ouvrirBase, remettreAZero } from './preparation.js';

describe('Inscriptions (HTTP et PostgreSQL)', () => {
  let app: INestApplication<App>;
  const base = ouvrirBase();

  beforeAll(async () => {
    app = await creerApplication(base);
  });
  beforeEach(() => remettreAZero(base));
  afterAll(() => app.close());

  const inscrire = async (sessionId: string, id: string) =>
    request(app.getHttpServer())
      .post(`/sessions/${sessionId}/inscriptions`)
      .set(await enTete(app, 'apprenant', id));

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

  it.each([
    ['s9', 'a5', 404, 'session-inconnue'],
    ['s1', 'a5', 409, 'session-commencee'],
    ['s2', 'a1', 409, 'deja-inscrit'],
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

  it('attend une inscription en cours avant de compter (R1)', async () => {
    const service = app.get(InscriptionsService);
    let seconde: Promise<unknown> = Promise.resolve();

    // La première inscription prend la place, sans être encore validée.
    await base.transaction(async (tx) => {
      const { Session, Inscription } = tx.orm.public;
      await Session.where({ id: 's2' }).forNoKeyUpdate().first();
      await Inscription.create({ sessionId: 's2', apprenantId: 'a5' });
      seconde = service.inscrire('s2', 'u1');
      await Promise.race([seconde, attendre(300)]);
    });

    await expect(seconde).rejects.toMatchObject({ motif: 'session-complete' });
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

  const annuler = async (inscriptionId: string, id: string) =>
    request(app.getHttpServer())
      .patch(`/inscriptions/${inscriptionId}`)
      .set(await enTete(app, 'apprenant', id))
      .send({ statut: 'annulee' });

  it('annule son inscription et libère la place (R4)', async () => {
    expect((await annuler('i1', 'a1')).body.statut).toBe('annulee');

    const sessions = await request(app.getHttpServer()).get(
      '/formations/f1/sessions',
    );
    expect(sessions.body[1].placesRestantes).toBe(2);
    expect((await inscrire('s2', 'a1')).status).toBe(201);
  });

  it('cache l’inscription d’une autre personne', async () => {
    const autrui = await annuler('i1', 'a2');
    const inconnue = await annuler('i99', 'a2');

    expect(autrui.status).toBe(404);
    expect(autrui.body).toEqual(inconnue.body);
  });

  it.each([
    ['formateur', 'u2', 's2', 200],
    ['formateur', 'u2', 's5', 403],
    ['responsable', 'u1', 's5', 200],
    ['apprenant', 'a1', 's2', 403],
  ] as const)('%s %s lit les inscrits de %s : %i', async (r, id, s, code) => {
    const reponse = await request(app.getHttpServer())
      .get(`/sessions/${s}/inscriptions`)
      .set(await enTete(app, r, id));

    expect(reponse.status).toBe(code);
    expect(reponse.text).not.toContain('@');
  });
});
