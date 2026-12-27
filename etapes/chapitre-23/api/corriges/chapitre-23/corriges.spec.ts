import {
  Controller,
  Get,
  type INestApplication,
  Module,
  Query,
} from '@nestjs/common';
import { APP_FILTER } from '@nestjs/core';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import type { App } from 'supertest/types.js';
import { CommunModule } from '../../src/commun/commun.module.js';
import { DepotFormationsMemoire } from '../../src/formations/depot-formations-memoire.js';
import { DEPOT_FORMATIONS } from '../../src/formations/depot-formations.js';
import { FORMATIONS_DEMONSTRATION } from '../../src/formations/formations-demonstration.js';
import { FormationsController } from '../../src/formations/formations.controller.js';
import { FormationsService } from '../../src/formations/formations.service.js';
import {
  publierSiDemande,
  schemaAvecDocumentation,
} from './documentation-selon-environnement.js';
import {
  filtrer,
  type FiltresDuree,
  schemaFiltresDuree,
} from './filtre-duree.js';
import { FiltreProblemes } from './filtre-problemes.js';
import { ModificationController, ModificationService } from './modification.js';

@Controller('durees')
class DureesController {
  @Get()
  lister(@Query({ schema: schemaFiltresDuree }) filtres: FiltresDuree) {
    return filtrer(FORMATIONS_DEMONSTRATION, filtres).map((f) => f.id);
  }
}

const depot = () => new DepotFormationsMemoire(FORMATIONS_DEMONSTRATION);
const services = [
  FormationsService,
  { provide: DEPOT_FORMATIONS, useFactory: depot },
];

@Module({
  imports: [CommunModule],
  controllers: [FormationsController, ModificationController, DureesController],
  providers: [...services, ModificationService],
})
class ModuleCorriges {}

@Module({
  controllers: [FormationsController],
  providers: [...services, { provide: APP_FILTER, useClass: FiltreProblemes }],
})
class ModuleProblemes {}

async function demarrer(
  module: typeof ModuleCorriges,
  preparer: (app: INestApplication) => void = () => {},
) {
  const reference = await Test.createTestingModule({
    imports: [module],
  }).compile();
  const app = reference.createNestApplication<INestApplication<App>>({
    logger: false,
  });
  preparer(app);
  await app.init();
  onTestFinished(() => app.close());
  return request(app.getHttpServer());
}

describe('Exercice 1', () => {
  it.each([
    ['', 200],
    ['?dureeMax=14', 200],
    ['?dureeMax=', 400],
    ['?dureeMax=long', 400],
  ])('GET /durees%s répond %i', async (filtre, statut) => {
    const reponse = await (
      await demarrer(ModuleCorriges)
    ).get(`/durees${filtre}`);
    expect(reponse.status).toBe(statut);
    if (filtre === '?dureeMax=14')
      expect(reponse.body).toEqual(['sql-analyse']);
  });
});

it.each([
  ['true', 200],
  [undefined, 404],
])('Exercice 3 : DOCUMENTATION=%s donne %i', async (DOCUMENTATION, statut) => {
  const environnement = schemaAvecDocumentation.parse({ DOCUMENTATION });
  const api = await demarrer(ModuleCorriges, (app) =>
    publierSiDemande(app, environnement),
  );
  expect((await api.get('/api/openapi.json')).status).toBe(statut);
});

describe('Exercice 4', () => {
  const modifier = async (corps: object, id = 'sql-analyse') =>
    (await demarrer(ModuleCorriges)).patch(`/formations/${id}`).send(corps);

  it('ne change que le champ envoyé', async () => {
    const reponse = await modifier({ dureeHeures: 21 });
    expect(reponse.status).toBe(200);
    expect(reponse.body).toEqual({
      ...FORMATIONS_DEMONSTRATION[1],
      dureeHeures: 21,
    });
  });

  it('accepte de renvoyer son propre titre', async () => {
    const { titre } = FORMATIONS_DEMONSTRATION[1]!;
    expect((await modifier({ titre })).status).toBe(200);
  });

  it('refuse une modification vide ou un titre déjà pris', async () => {
    expect((await modifier({})).status).toBe(400);
    const { titre } = FORMATIONS_DEMONSTRATION[0]!;
    expect((await modifier({ titre })).status).toBe(409);
  });

  it('répond 404 pour une formation inconnue', async () => {
    expect((await modifier({ dureeHeures: 7 }, 'zzz')).status).toBe(404);
  });
});

it('Exercice 5 : les deux formats cohabitent', async () => {
  const reponse = await (
    await demarrer(ModuleProblemes)
  ).get('/formations/zzz');
  expect(reponse.status).toBe(404);
  expect(reponse.type).toBe('application/problem+json');
  expect(reponse.body).toEqual({
    type: '/problemes/formation-inconnue',
    title: "Cette formation n'existe pas.",
    status: 404,
    motif: 'formation-inconnue',
    message: "Cette formation n'existe pas.",
  });
});
