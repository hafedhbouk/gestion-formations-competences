import type { INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import type { App } from 'supertest/types.js';
import {
  DEPOT_FORMATIONS,
  type DepotFormations,
} from '../../src/formations/depot-formations.js';
import { creerDepot } from './depot-formations-fichier.js';
import { FormateursModule } from './formateurs/formateurs.module.js';
import { HORLOGE, OuvertureModule, OuvertureService } from './horloge.js';
import { SanteModule } from './sante.module.js';

describe('Corrigés du chapitre 22', () => {
  it('exercices 1 et 2 : santé et formateurs', async () => {
    const module = await Test.createTestingModule({
      imports: [SanteModule, FormateursModule],
    }).compile();
    const app: INestApplication<App> = module.createNestApplication();
    await app.init();
    const serveur = app.getHttpServer();

    await request(serveur).get('/sante').expect(200, { etat: 'ok' });
    const liste = await request(serveur).get('/formateurs').expect(200);
    expect(liste.body).toHaveLength(2);
    await request(serveur).get('/formateurs/amina').expect(200);
    await request(serveur).get('/formateurs/inconnu').expect(404);
    await app.close();
  });

  it('exercice 4 : la date vient de l’horloge injectée', async () => {
    const module = await Test.createTestingModule({
      imports: [OuvertureModule],
    })
      .overrideProvider(HORLOGE)
      .useValue(() => new Date('2027-03-01T09:00:00Z'))
      .compile();

    expect(module.get(OuvertureService).dater('f1').ouverteLe).toBe(
      '2027-03-01T09:00:00.000Z',
    );
  });

  it('exercice 5 : le dépôt est choisi par la configuration', async () => {
    const module = await Test.createTestingModule({
      providers: [
        {
          provide: DEPOT_FORMATIONS,
          useFactory: () =>
            creerDepot('corriges/chapitre-22/formations.exemple.json'),
        },
      ],
    }).compile();
    const depot = module.get<DepotFormations>(DEPOT_FORMATIONS);

    expect(await depot.trouver('git-equipe')).toBeDefined();
    expect(await (await creerDepot(undefined)).lister()).toEqual([]);
  });
});
