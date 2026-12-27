import type { INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import type { App } from 'supertest/types.js';
import { AppModule } from '../../src/app.module.js';
import { HORLOGE } from '../../src/commun/horloge.js';
import { charger } from '../../src/demonstration/charger.js';
import { type ClientBase, creerClient } from '../../src/prisma/client.js';
import { BASE } from '../../src/prisma/prisma.module.js';
import { ADRESSE } from './adresse.js';
import { securiser } from '../../src/securite.js';

export const JOUR = '2027-03-01';

export const ouvrirBase = (ecrire?: (sql: string) => void) =>
  creerClient(ADRESSE, ecrire);

export async function vider(base: ClientBase): Promise<void> {
  await base.execute(
    base.raw.sql`TRUNCATE utilisateur, formation, competence CASCADE`
      .affectedCount()
      .build(),
  );
}

export async function remettreAZero(base: ClientBase): Promise<void> {
  await vider(base);
  await charger(base, JOUR);
}

export async function creerApplication(
  base: ClientBase,
): Promise<INestApplication<App>> {
  const module = await Test.createTestingModule({ imports: [AppModule] })
    .overrideProvider(BASE)
    .useValue(base)
    .overrideProvider(HORLOGE)
    .useValue(() => JOUR)
    .compile();
  const app = module.createNestApplication<INestApplication<App>>({
    logger: false,
  });
  securiser(app);
  await app.init();
  return app;
}
