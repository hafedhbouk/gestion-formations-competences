import type { INestApplication } from '@nestjs/common';
import request from 'supertest';
import type { App } from 'supertest/types.js';
import { DepotFormationsMemoire } from '../src/formations/depot-formations-memoire.js';
import type { Formation } from '../src/formations/formation.js';
import { enTete } from './connecter.js';
import { creerApplication } from './preparation.js';

const docker: Formation = {
  id: 'f1',
  titre: 'Docker',
  domaine: 'reseaux',
  dureeHeures: 7,
  presentation: 'Construire et lancer une image.',
};
const { id: _, ...sansId } = docker;
const git = { ...sansId, titre: 'Git', domaine: 'developpement' };

describe('Formations (HTTP)', () => {
  let app: INestApplication<App>;

  beforeEach(async () => {
    app = await creerApplication(new DepotFormationsMemoire([docker]));
  });

  afterEach(() => app.close());

  const creer = async (corps: object) =>
    request(app.getHttpServer())
      .post('/formations')
      .set(await enTete(app, 'responsable'))
      .send(corps);

  it('renvoie la formation demandée', async () => {
    const reponse = await request(app.getHttpServer()).get('/formations/f1');

    expect(reponse.status).toBe(200);
    expect(reponse.body).toEqual(docker);
  });

  it('répond 404 pour un identifiant inconnu', async () => {
    const reponse = await request(app.getHttpServer()).get('/formations/f2');

    expect(reponse.status).toBe(404);
    expect(reponse.body.motif).toBe('formation-inconnue');
  });

  it('crée une formation et donne son adresse', async () => {
    const reponse = await creer({ ...git, titre: '  Git ' });

    expect(reponse.status).toBe(201);
    expect(reponse.body).toMatchObject(git);
    expect(reponse.headers.location).toBe(`/api/formations/${reponse.body.id}`);
  });

  it('nomme chaque champ refusé', async () => {
    const reponse = await creer({ ...git, titre: 42, dureeHeures: 0 });

    expect(reponse.status).toBe(400);
    expect(reponse.body.motif).toBe('donnees-invalides');
    const champs = reponse.body.details.map((d: { champ: string }) => d.champ);
    expect(champs).toEqual(['titre', 'dureeHeures']);
  });

  it('refuse un champ imprévu', async () => {
    expect((await creer({ ...git, id: 'f1' })).status).toBe(400);
  });

  it('refuse un titre déjà utilisé', async () => {
    const reponse = await creer({ ...git, titre: 'Docker' });

    expect(reponse.status).toBe(409);
    expect(reponse.body.motif).toBe('titre-deja-utilise');
  });

  it.each([
    ['domaine=reseaux', 200],
    ['domaine=cuisine', 400],
    ['domain=reseaux', 400],
  ])('GET /formations?%s répond %i', async (filtre, statut) => {
    const reponse = await request(app.getHttpServer()).get(
      `/formations?${filtre}`,
    );

    expect(reponse.status).toBe(statut);
  });
});

it('ne révèle pas le détail d’une panne', async () => {
  const depot = new DepotFormationsMemoire();
  depot.lister = () => Promise.reject(new Error('mot de passe refusé'));
  const app = await creerApplication(depot);

  const reponse = await request(app.getHttpServer()).get('/formations');

  expect(reponse.status).toBe(500);
  expect(reponse.text).not.toContain('mot de passe');
  await app.close();
});
