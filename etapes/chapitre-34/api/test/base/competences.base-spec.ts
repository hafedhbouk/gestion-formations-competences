import type { INestApplication } from '@nestjs/common';
import request from 'supertest';
import type { App } from 'supertest/types.js';
import { enTete } from '../connecter.js';
import { creerApplication, ouvrirBase, remettreAZero } from './preparation.js';

const adresse = (session: string, competence: string, apprenant: string) =>
  `/sessions/${session}/competences/${competence}/apprenants/${apprenant}`;

describe('Valider une compétence (US7)', () => {
  const base = ouvrirBase();
  let app: INestApplication<App>;
  let formateur: { authorization: string };
  let amina: { authorization: string };

  beforeAll(async () => {
    app = await creerApplication(base);
    formateur = await enTete(app, 'formateur', 'u2');
    amina = await enTete(app, 'apprenant', 'a1');
  });
  beforeEach(() => remettreAZero(base));
  afterAll(() => app.close());

  const client = () => request(app.getHttpServer());
  const acquises = async () =>
    (await client().get('/utilisateurs/moi/competences').set(amina)).body;

  it('est acquise, avec la date et le nom du formateur', async () => {
    await client()
      .put(adresse('s1', 'c1', 'a1'))
      .set(formateur)
      .expect(204);

    expect(await acquises()).toEqual([
      {
        id: 'c1',
        libelle: 'Écrire une requête avec jointure',
        valideeLe: '2027-03-01',
        formateur: 'Karim Belhadj',
      },
    ]);
  });

  it('reste unique après deux demandes, puis peut être retirée', async () => {
    const demande = adresse('s1', 'c1', 'a1');
    const deux = await Promise.all([
      client().put(demande).set(formateur),
      client().put(demande).set(formateur),
    ]);
    expect(deux.map((r) => r.status)).toEqual([204, 204]);
    expect(await acquises()).toHaveLength(1);

    await client().delete(demande).set(formateur).expect(204);
    expect(await acquises()).toEqual([]);
  });

  it.each([
    ['s1', 'c3', 'a1', 409, 'competence-non-visee'],
    ['s1', 'c1', 'a4', 404, 'inscription-inconnue'],
    ['s2', 'c1', 'a1', 409, 'session-non-terminee'],
    ['s5', 'c3', 'a2', 403, 'acces-refuse'],
    ['absente', 'c1', 'a1', 404, 'session-inconnue'],
  ])('refuse %s, %s, %s', async (session, competence, a, statut, motif) => {
    const reponse = await client()
      .put(adresse(session, competence, a))
      .set(formateur);

    expect(reponse.status).toBe(statut);
    expect(reponse.body).toMatchObject({ motif });
  });

  it('refuse une inscription annulée', async () => {
    await base.orm.public.Inscription.where({ id: 'i7' }).updateFirst({
      statut: 'annulee',
      annuleeLe: '2027-02-10',
    });
    const reponse = await client()
      .put(adresse('s1', 'c1', 'a1'))
      .set(formateur);

    expect(reponse.body).toMatchObject({ motif: 'inscription-annulee' });
  });

  it('refuse une personne restée en attente', async () => {
    await base.orm.public.Inscription.where({ id: 'i7' }).updateFirst({
      statut: 'en_attente',
    });
    const reponse = await client()
      .put(adresse('s1', 'c1', 'a1'))
      .set(formateur);

    expect(reponse.body).toMatchObject({ motif: 'inscription-inconnue' });
  });

  it('montre au formateur ses inscrits et leurs compétences', async () => {
    await client()
      .put(adresse('s1', 'c2', 'a5'))
      .set(formateur);
    const { body } = await client()
      .get('/sessions/s1/competences')
      .set(formateur);

    expect(body).toMatchObject({
      terminee: true,
      session: { formation: { titre: 'Analyser des données avec SQL' } },
    });
    expect(body.competences).toHaveLength(2);
    expect(body.apprenants).toContainEqual({
      id: 'a5',
      nom: 'Emna Zouari',
      acquises: ['c2'],
    });
  });
});
