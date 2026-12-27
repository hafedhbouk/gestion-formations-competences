import type { Compte } from '@centre/contrats/compte';
import type { MonInscription } from '@centre/contrats/inscription';
import type { INestApplication } from '@nestjs/common';
import request from 'supertest';
import type { App } from 'supertest/types.js';
import { enTete } from '../connecter.js';
import { creerApplication, ouvrirBase, remettreAZero } from './preparation.js';

describe('Listes réservées', () => {
  const base = ouvrirBase();
  let app: INestApplication<App>;

  beforeAll(async () => {
    app = await creerApplication(base);
    await remettreAZero(base);
  });
  afterAll(() => app.close());

  const client = () => request(app.getHttpServer());

  it('donne les comptes page par page', async () => {
    const administrateur = await enTete(app, 'administrateur', 'u3');
    const lire = async (suite: string): Promise<string[]> => {
      const { body } = await client()
        .get(`/utilisateurs?limite=5${suite}`)
        .set(administrateur);
      return (body as Compte[]).map((c) => c.id);
    };

    expect(await lire('')).toEqual(['a1', 'a2', 'a3', 'a4', 'a5']);
    expect(await lire('&apres=a5@centre.example')).toEqual(['u1', 'u2', 'u3']);
  });

  it('empêche de changer son propre rôle', async () => {
    const administrateur = await enTete(app, 'administrateur', 'u3');
    const reponse = await client()
      .patch('/utilisateurs/u3')
      .set(administrateur)
      .send({ role: 'apprenant' });

    expect(reponse.body).toMatchObject({ motif: 'acces-refuse' });
  });

  it('donne à chacun ses seules inscriptions, par date', async () => {
    const { body } = await client()
      .get('/utilisateurs/moi/inscriptions')
      .set(await enTete(app, 'apprenant', 'a1'));

    const miennes = body as MonInscription[];
    expect(miennes.map((i) => i.id)).toEqual(['i7', 'i1', 'i5']);
    expect(miennes[0]?.session.formation).toEqual({
      id: 'f1',
      titre: 'Analyser des données avec SQL',
    });
  });

  it('confie une session à un formateur, et à lui seul', async () => {
    const responsable = await enTete(app, 'responsable', 'u1');
    const session = { debut: '2027-06-07', fin: '2027-06-08', capacite: 12 };
    const ouvrir = (formateurId: string) =>
      client()
        .post('/formations/f2/sessions')
        .set(responsable)
        .send({ ...session, formateurId });

    expect((await ouvrir('a1')).body).toMatchObject({
      motif: 'formateur-inconnu',
    });
    expect((await ouvrir('u2')).status).toBe(201);
  });
});
