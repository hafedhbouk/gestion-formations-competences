import type { INestApplication } from '@nestjs/common';
import { CapturingLogger, Test } from '@nestjs/testing';
import request from 'supertest';
import type { App } from 'supertest/types.js';
import { AppModule } from '../../src/app.module.js';
import { DepotFormationsPrisma } from '../../src/formations/depot-formations-prisma.js';
import { BASE } from '../../src/prisma/prisma.module.js';
import { DepotSessionsMemoire } from '../../src/sessions/depot-sessions-memoire.js';
import { DepotSessionsPrisma } from '../../src/sessions/depot-sessions-prisma.js';
import { ouvrirBase, vider } from '../../test/base/preparation.js';
import { verifierDepotSessions } from './depot-sessions.js';

const base = ouvrirBase();
afterAll(() => base.close());

describe('exercice 2 : en mémoire', () => {
  verifierDepotSessions(async () => new DepotSessionsMemoire());
});

describe('exercice 2 : PostgreSQL', () => {
  verifierDepotSessions(async () => {
    await vider(base);
    await new DepotFormationsPrisma(base).ajouter({
      id: 'git',
      titre: 'Git',
      domaine: 'developpement',
      dureeHeures: 7,
      presentation: 'Enregistrer son travail.',
    });
    return new DepotSessionsPrisma(base);
  });
});

it('exercice 3 : le journal note l’échec, pas ce qui a été saisi', async () => {
  const journal = new CapturingLogger();
  const module = await Test.createTestingModule({ imports: [AppModule] })
    .setLogger(journal)
    .overrideProvider(BASE)
    .useValue(base)
    .compile();
  const app = module.createNestApplication<INestApplication<App>>();
  await app.init();

  await request(app.getHttpServer())
    .post('/connexion')
    .send({ courriel: 'secret@centre.example', motDePasse: 'mot secret' });

  journal.assertLogged({ level: 'warn', context: 'Sécurité' });
  expect(JSON.stringify(journal.entries)).not.toContain('secret');
  await app.close();
});
