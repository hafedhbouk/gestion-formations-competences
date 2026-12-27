import type { INestApplication } from '@nestjs/common';
import request from 'supertest';
import type { App } from 'supertest/types.js';
import { ComptesService } from '../../src/comptes/comptes.service.js';
import { MOT_DE_PASSE } from '../../src/demonstration/donnees.js';
import { decrireApi } from '../../src/documentation.js';
import {
  creerApplication,
  ouvrirBase,
  remettreAZero,
} from '../../test/base/preparation.js';
import { changerMotDePasse } from './changer-mot-de-passe.js';
import { changerRole } from './dernier-administrateur.js';

const base = ouvrirBase();
let app: INestApplication<App>;

beforeAll(async () => {
  app = await creerApplication(base);
});
beforeEach(() => remettreAZero(base));
afterAll(() => app.close());

it('exercice 2 : sans connexion, seules ces opérations répondent', async () => {
  const PUBLIQUES = [
    'DELETE /connexion',
    'GET /formations',
    'GET /formations/{formationId}/sessions',
    'GET /formations/{id}',
    'POST /connexion',
    'POST /connexion/renouvellement',
    'POST /utilisateurs',
  ];
  const ouvertes: string[] = [];

  for (const [chemin, element] of Object.entries(decrireApi(app).paths)) {
    for (const methode of ['get', 'post', 'patch', 'delete'] as const) {
      if (!element[methode]) continue;
      const adresse = chemin.replaceAll(/\{\w+\}/g, 'x');
      const reponse = await request(app.getHttpServer())[methode](adresse);
      if (reponse.headers['www-authenticate'] && !chemin.includes('connexion'))
        continue;
      ouvertes.push(`${methode.toUpperCase()} ${chemin}`);
    }
  }
  expect(ouvertes.toSorted()).toEqual(PUBLIQUES);
});

it('exercice 3 : change le mot de passe avec l’ancien', async () => {
  const nouveau = 'une phrase toute nouvelle';
  const comptes = app.get(ComptesService, { strict: false });

  expect(await changerMotDePasse(base, 'a1', 'faux', nouveau)).toBe(false);
  expect(await changerMotDePasse(base, 'a1', MOT_DE_PASSE, nouveau)).toBe(true);
  const courriel = 'a1@centre.example';
  await expect(
    comptes.identifier({ courriel, motDePasse: MOT_DE_PASSE }),
  ).rejects.toMatchObject({ motif: 'identifiants-incorrects' });
  await expect(
    comptes.identifier({ courriel, motDePasse: nouveau }),
  ).resolves.toMatchObject({ id: 'a1' });
});

it('exercice 4 : garde toujours un administrateur', async () => {
  expect(await changerRole(base, 'u3', 'apprenant')).toBe(
    'dernier-administrateur',
  );
  expect(await changerRole(base, 'u1', 'administrateur')).toBe('modifie');

  const retraits = await Promise.all([
    changerRole(base, 'u1', 'apprenant'),
    changerRole(base, 'u3', 'apprenant'),
  ]);
  expect(retraits.toSorted()).toEqual(['dernier-administrateur', 'modifie']);
});
