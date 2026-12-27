import type { INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import type { App } from 'supertest/types.js';
import { AppModule } from '../src/app.module.js';
import { DepotFormationsMemoire } from '../src/formations/depot-formations-memoire.js';
import { DEPOT_FORMATIONS } from '../src/formations/depot-formations.js';

describe('Formations (HTTP)', () => {
  let app: INestApplication<App>;

  beforeEach(async () => {
    const module = await Test.createTestingModule({ imports: [AppModule] })
      .overrideProvider(DEPOT_FORMATIONS)
      .useValue(
        new DepotFormationsMemoire([
          { id: 'f1', titre: 'Docker', domaine: 'reseaux', dureeHeures: 7 },
        ]),
      )
      .compile();
    app = module.createNestApplication();
    await app.init();
  });

  afterEach(() => app.close());

  it('renvoie la formation demandée', async () => {
    const reponse = await request(app.getHttpServer()).get('/formations/f1');

    expect(reponse.status).toBe(200);
    expect(reponse.body.titre).toBe('Docker');
  });

  it('répond 404 pour un identifiant inconnu', async () => {
    const reponse = await request(app.getHttpServer()).get('/formations/f2');

    expect(reponse.status).toBe(404);
  });

  it('répond 201 après une création', async () => {
    const reponse = await request(app.getHttpServer())
      .post('/formations')
      .send({ titre: 'Git', domaine: 'developpement', dureeHeures: 7 });

    expect(reponse.status).toBe(201);
    expect(reponse.body.id).toEqual(expect.any(String));
  });
});
