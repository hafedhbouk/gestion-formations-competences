import type { INestApplication } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import request from 'supertest';
import type { App } from 'supertest/types.js';
import { DepotFormationsMemoire } from '../src/formations/depot-formations-memoire.js';
import { enTete } from './connecter.js';
import { FORMATIONS } from './exemples.js';
import { creerApplication } from './preparation.js';

const git = {
  titre: 'Git',
  domaine: 'developpement',
  dureeHeures: 7,
  presentation: 'Enregistrer son travail.',
};

describe('Accès (HTTP)', () => {
  let app: INestApplication<App>;

  beforeEach(async () => {
    app = await creerApplication(new DepotFormationsMemoire(FORMATIONS));
  });
  afterEach(() => app.close());

  const creer = (enTetes: Record<string, string>) =>
    request(app.getHttpServer()).post('/formations').set(enTetes).send(git);

  it('laisse lire le catalogue sans connexion', async () => {
    const reponse = await request(app.getHttpServer()).get('/formations');

    expect(reponse.status).toBe(200);
    expect(reponse.headers['x-content-type-options']).toBe('nosniff');
  });

  it('demande de se connecter pour créer', async () => {
    const reponse = await creer({});

    expect(reponse.status).toBe(401);
    expect(reponse.headers['www-authenticate']).toBe('Bearer');
    expect(reponse.body.motif).toBe('non-connecte');
  });

  it.each([
    ['apprenant', 403],
    ['formateur', 403],
    ['administrateur', 403],
    ['responsable', 201],
  ] as const)('un %s reçoit %i en créant', async (role, statut) => {
    expect((await creer(await enTete(app, role))).status).toBe(statut);
  });

  it('refuse un jeton modifié, expiré, non signé ou d’un autre usage', async () => {
    const jwt = app.get(JwtService, { strict: false });
    const contenu = { sub: 'a1', role: 'responsable' };
    const { authorization } = await enTete(app, 'apprenant');
    const [entete, , signature] = authorization.split('.');
    const corps = Buffer.from(JSON.stringify(contenu)).toString('base64url');
    const sansSignature = Buffer.from('{"alg":"none"}').toString('base64url');
    const jetons = [
      `${entete}.${corps}.${signature}`,
      `Bearer ${jwt.sign(contenu, { expiresIn: -1 })}`,
      `Bearer ${sansSignature}.${corps}.`,
      `Bearer ${jwt.sign(contenu, { audience: 'autre' })}`,
    ];

    for (const jeton of jetons) {
      expect((await creer({ authorization: jeton })).status).toBe(401);
    }
  });

  it('refuse une écriture venue d’un autre site', async () => {
    const reponse = await creer({
      ...(await enTete(app, 'responsable')),
      'sec-fetch-site': 'cross-site',
    });

    expect(reponse.status).toBe(403);
  });
});
