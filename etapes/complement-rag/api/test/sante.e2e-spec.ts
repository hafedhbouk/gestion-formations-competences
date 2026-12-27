import type { INestApplication } from '@nestjs/common';
import request from 'supertest';
import type { App } from 'supertest/types.js';
import { DepotFormationsMemoire } from '../src/formations/depot-formations-memoire.js';
import { creerApplication } from './preparation.js';

describe('Santé, base injoignable', () => {
  let app: INestApplication<App>;

  beforeAll(async () => {
    app = await creerApplication(new DepotFormationsMemoire());
  });
  afterAll(() => app.close());

  it('dit que le programme est vivant', async () => {
    const reponse = await request(app.getHttpServer()).get('/sante/vivante');

    expect(reponse.status).toBe(200);
    expect(reponse.body).toEqual({ version: 'locale' });
  });

  it('dit que le service ne peut pas être rendu', async () => {
    const reponse = await request(app.getHttpServer()).get('/sante/prete');

    expect(reponse.status).toBe(503);
    expect(reponse.body).toEqual({
      motif: 'http-503',
      message: 'Base indisponible.',
    });
  });
});
