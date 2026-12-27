import type { INestApplication } from '@nestjs/common';
import type { NestExpressApplication } from '@nestjs/platform-express';
import { Test } from '@nestjs/testing';
import type { App } from 'supertest/types.js';
import { AppModule } from '../../src/app.module.js';
import { HORLOGE } from '../../src/commun/horloge.js';
import { charger } from '../../src/demonstration/charger.js';
import { vider } from '../../src/demonstration/vider.js';
import { type ClientBase, creerClient } from '../../src/prisma/client.js';
import {
  REGLAGES_MODELE,
  type ReglagesModele,
} from '../../src/modele/modele.service.js';
import {
  REGLAGES_VECTEURS,
  type ReglagesVecteurs,
} from '../../src/documents/vecteurs.service.js';
import { BASE } from '../../src/prisma/prisma.module.js';
import { ADRESSE } from './adresse.js';
import { securiser } from '../../src/securite.js';

export { vider };
export const JOUR = '2027-03-01';

export const ouvrirBase = (ecrire?: (sql: string) => void) =>
  creerClient(ADRESSE, ecrire);

export async function remettreAZero(base: ClientBase): Promise<void> {
  await vider(base);
  await charger(base, JOUR);
}

const SANS_MODELE: ReglagesModele = { url: '', cle: '', nom: '', delaiMs: 1 };

const SANS_VECTEURS: ReglagesVecteurs = {
  url: '',
  cle: '',
  nom: '',
  delaiMs: 1,
  distanceMax: 0,
};

export async function creerApplication(
  base: ClientBase,
  modele = SANS_MODELE,
  vecteurs = SANS_VECTEURS,
): Promise<INestApplication<App>> {
  const module = await Test.createTestingModule({ imports: [AppModule] })
    .overrideProvider(BASE)
    .useValue(base)
    .overrideProvider(HORLOGE)
    .useValue(() => JOUR)
    .overrideProvider(REGLAGES_MODELE)
    .useValue(modele)
    .overrideProvider(REGLAGES_VECTEURS)
    .useValue(vecteurs)
    .compile();
  const app = module.createNestApplication<NestExpressApplication>({
    logger: false,
  });
  securiser(app);
  await app.init();
  return app;
}
