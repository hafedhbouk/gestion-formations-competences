import type { INestApplication } from '@nestjs/common';
import request from 'supertest';
import type { App } from 'supertest/types.js';
import { AttestationsService } from '../../src/attestations/attestations.service.js';
import { enTete } from '../connecter.js';
import { creerApplication, ouvrirBase, remettreAZero } from './preparation.js';

const CODE = /^[0-9A-Z]{4}(-[0-9A-Z]{4}){3}$/;

describe('Obtenir et vérifier une attestation (US12)', () => {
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
  const validation = (competence: string) =>
    `/sessions/s1/competences/${competence}/apprenants/a1`;
  const valider = (competence: string) =>
    client().put(validation(competence)).set(formateur).expect(204);
  const demander = (qui = amina, session = 's1') =>
    client().post(`/sessions/${session}/attestations`).set(qui);
  const verifier = (code: string) => client().get(`/attestations/${code}`);

  it('scénario 1 : délivre une attestation complète', async () => {
    await valider('c1');
    await valider('c2');

    const { status, body } = await demander();

    expect(status).toBe(201);
    const formateurEtDate = {
      valideeLe: '2027-03-01',
      formateur: 'Karim Belhadj',
    };
    expect(body).toEqual({
      code: expect.stringMatching(CODE),
      nom: 'Amina Trabelsi',
      formation: 'Analyser des données avec SQL',
      debut: '2027-02-19',
      fin: '2027-02-20',
      emiseLe: '2027-03-01',
      valable: true,
      competences: [
        { libelle: 'Écrire une requête avec jointure', ...formateurEtDate },
        { libelle: 'Lire un plan de requête', ...formateurEtDate },
      ],
    });
  });

  it('scénario 2 : refuse quand rien n’est validé', async () => {
    const { status, body } = await demander();

    expect(status).toBe(409);
    expect(body.motif).toBe('aucune-competence-validee');
  });

  it('scénario 3 : rend la même, même à deux demandes ensemble', async () => {
    await valider('c1');

    const reponses = await Promise.all(
      Array.from({ length: 8 }, () => demander()),
    );

    expect(reponses.every(({ status }) => status === 201)).toBe(true);
    const codes = new Set(reponses.map(({ body }) => body.code));
    expect(codes.size).toBe(1);
    expect((await demander()).body.code).toBe([...codes][0]);
  });

  // Par HTTP, les demandes arrivent trop étalées pour se croiser.
  it('scénario 3 : rend la même à vingt demandes simultanées', async () => {
    await valider('c1');
    await valider('c2');
    const service = app.get(AttestationsService);

    const recues = await Promise.all(
      Array.from({ length: 20 }, () => service.obtenir('s1', 'a1')),
    );

    expect(new Set(recues.map(({ code }) => code)).size).toBe(1);
    expect(await base.orm.public.Attestation.all()).toHaveLength(1);
  });

  it('scénario 4 : en délivre une nouvelle après une validation', async () => {
    await valider('c1');
    const ancienne = (await demander()).body;
    await valider('c2');
    const nouvelle = (await demander()).body;

    expect(nouvelle.code).not.toBe(ancienne.code);
    expect(nouvelle.competences).toHaveLength(2);
    expect((await verifier(ancienne.code)).body).toEqual(ancienne);
  });

  it('scénario 5 : n’est plus valable si une validation est retirée', async () => {
    await valider('c1');
    await valider('c2');
    const { body } = await demander();
    await client().delete(validation('c2')).set(formateur).expect(204);

    const verifiee = (await verifier(body.code)).body;
    expect(verifiee).toEqual({ ...body, valable: false });

    const nouvelle = (await demander()).body;
    expect(nouvelle.code).not.toBe(body.code);
    expect(nouvelle.competences).toHaveLength(1);
  });

  it('scénario 6 : se vérifie sans compte, tirets et casse libres', async () => {
    await valider('c1');
    const { body } = await demander();

    const saisi = body.code.toLowerCase().replaceAll('-', '');
    const reponse = await verifier(saisi)
      .expect(200)
      .expect('Cache-Control', 'no-store');

    expect(reponse.body).toEqual(body);
    expect(reponse.text).not.toMatch(/a1|u2|@|s1/);
  });

  it.each(['AAAA-AAAA-AAAA-AAAA', 'x', '%20', 'a'.repeat(5000)])(
    'scénario 7 : ne dit rien d’un code inconnu',
    async (code) => {
      const { status, body } = await verifier(code);

      expect(status).toBe(404);
      expect(body.motif).toBe('attestation-inconnue');
    },
  );

  it('scénario 8 : garde le titre du jour de sa délivrance', async () => {
    await valider('c1');
    const { body } = await demander();
    await base.orm.public.Formation.where({ id: 'f1' }).updateFirst({
      titre: 'SQL avancé',
    });
    await base.orm.public.Utilisateur.where({ id: 'a1' }).updateFirst({
      nom: 'Amina Ben Salah',
    });

    expect((await verifier(body.code)).body).toEqual(body);
    expect((await demander()).body).toEqual(body);
  });

  it('scénario 9 : refuse la session d’une autre personne', async () => {
    await valider('c1');
    const bilel = await enTete(app, 'apprenant', 'a2');

    expect((await demander(bilel)).status).toBe(409);
    expect((await demander(amina, 'absente')).status).toBe(409);
  });
});
