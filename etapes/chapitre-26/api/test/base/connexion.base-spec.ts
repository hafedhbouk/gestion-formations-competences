import type { INestApplication } from '@nestjs/common';
import request from 'supertest';
import type { App } from 'supertest/types.js';
import { MOT_DE_PASSE } from '../../src/demonstration/donnees.js';
import { enTete } from '../connecter.js';
import { creerApplication, ouvrirBase, remettreAZero } from './preparation.js';

const amina = { courriel: 'a1@centre.example', motDePasse: MOT_DE_PASSE };

describe('Connexion (HTTP et PostgreSQL)', () => {
  let app: INestApplication<App>;
  const base = ouvrirBase();
  const http = () => request(app.getHttpServer());

  beforeEach(async () => {
    await remettreAZero(base);
    app = await creerApplication(base);
  });
  afterAll(() => base.close());

  const connecter = (identifiants: object) =>
    http().post('/connexion').send(identifiants);
  const renouveler = (cookie: string) =>
    http().post('/connexion/renouvellement').set('Cookie', cookie);
  const cookieDe = (reponse: request.Response) =>
    String(reponse.headers['set-cookie']).split(';')[0]!;

  it('crée un compte apprenant, quoi que demande le client', async () => {
    const nouveau = {
      nom: 'Lotfi Ferchichi',
      courriel: ' Lotfi@Centre.example ',
      motDePasse: 'une phrase assez longue',
    };
    const refus = await http()
      .post('/utilisateurs')
      .send({ ...nouveau, role: 'administrateur' });
    const reponse = await http().post('/utilisateurs').send(nouveau);

    expect(refus.status).toBe(400);
    expect(reponse.status).toBe(201);
    expect(reponse.body).toEqual({
      id: expect.any(String),
      nom: 'Lotfi Ferchichi',
      courriel: 'lotfi@centre.example',
      role: 'apprenant',
    });
    const [ligne] = await base.orm.public.MotDePasse.where({
      utilisateurId: reponse.body.id,
    }).all();
    expect(ligne?.empreinte).toMatch(/^\$argon2id\$/);
    expect((await http().post('/utilisateurs').send(nouveau)).status).toBe(409);
  });

  it('connecte, puis reconnaît la personne', async () => {
    const reponse = await connecter(amina);

    expect(reponse.status).toBe(201);
    expect(reponse.headers['set-cookie']?.[0]).toMatch(
      /Path=\/api\/connexion;.*HttpOnly; Secure; SameSite=Strict/,
    );
    expect(reponse.text).not.toContain('argon2id');
    const moi = await http()
      .get('/utilisateurs/moi')
      .auth(reponse.body.jeton, { type: 'bearer' });
    expect(moi.body).toMatchObject({ id: 'a1', role: 'apprenant' });
  });

  it('répond pareil à une adresse inconnue et à un mauvais mot de passe', async () => {
    const mauvais = await connecter({ ...amina, motDePasse: 'autre' });
    const inconnue = await connecter({ ...amina, courriel: 'x@y.example' });

    expect(mauvais.status).toBe(401);
    expect(inconnue.status).toBe(401);
    expect(inconnue.body).toEqual(mauvais.body);
  });

  it('refuse la sixième tentative en une minute', async () => {
    const statuts: number[] = [];
    for (let i = 0; i < 6; i++) {
      const reponse = await connecter({ ...amina, motDePasse: `essai ${i}` });
      statuts.push(reponse.status);
    }

    expect(statuts).toEqual([401, 401, 401, 401, 401, 429]);
  });

  it('remplace le jeton de renouvellement à chaque usage', async () => {
    const premier = cookieDe(await connecter(amina));
    const reponse = await renouveler(premier);

    expect(reponse.status).toBe(201);
    expect(cookieDe(reponse)).not.toBe(premier);
    expect((await renouveler(cookieDe(reponse))).status).toBe(201);
  });

  it('ferme toute la famille quand un ancien jeton revient', async () => {
    const vole = cookieDe(await connecter(amina));
    const legitime = cookieDe(await renouveler(vole));

    expect((await renouveler(vole)).status).toBe(401);
    expect((await renouveler(legitime)).status).toBe(401);
  });

  it('se déconnecte', async () => {
    const cookie = cookieDe(await connecter(amina));
    const depart = await http().delete('/connexion').set('Cookie', cookie);

    expect(depart.status).toBe(204);
    expect((await renouveler(cookie)).status).toBe(401);
  });

  it('un nouveau rôle interdit de renouveler l’ancien', async () => {
    const cookie = cookieDe(await connecter(amina));
    const reponse = await http()
      .patch('/utilisateurs/a1')
      .set(await enTete(app, 'administrateur', 'u3'))
      .send({ role: 'formateur' });

    expect(reponse.body.role).toBe('formateur');
    expect((await renouveler(cookie)).status).toBe(401);
  });

  it('réserve l’attribution des rôles à l’administrateur', async () => {
    const reponse = await http()
      .patch('/utilisateurs/a1')
      .set(await enTete(app, 'responsable', 'u1'))
      .send({ role: 'administrateur' });

    expect(reponse.status).toBe(403);
  });
});
