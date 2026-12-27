import type { INestApplication } from '@nestjs/common';
import request from 'supertest';
import type { App } from 'supertest/types.js';
import { DepotFormationsMemoire } from '../src/formations/depot-formations-memoire.js';
import { FORMATIONS_DEMONSTRATION } from '../src/formations/formations-demonstration.js';
import { DepotSessionsMemoire } from '../src/sessions/depot-sessions-memoire.js';
import { SESSIONS_DEMONSTRATION } from '../src/sessions/sessions-demonstration.js';
import { creerApplication } from './preparation.js';

const juin = { debut: '2027-06-07', fin: '2027-06-08', capacite: 12 };

describe('Sessions (HTTP)', () => {
  let app: INestApplication<App>;

  beforeEach(async () => {
    app = await creerApplication(
      new DepotFormationsMemoire(FORMATIONS_DEMONSTRATION),
      new DepotSessionsMemoire(SESSIONS_DEMONSTRATION),
    );
  });

  afterEach(() => app.close());

  const ouvrir = (formationId: string, corps: object) =>
    request(app.getHttpServer())
      .post(`/formations/${formationId}/sessions`)
      .send(corps);

  it('liste les sessions sans le formateur', async () => {
    const reponse = await request(app.getHttpServer()).get(
      '/formations/sql-analyse/sessions',
    );

    expect(reponse.status).toBe(200);
    expect(reponse.body).toHaveLength(2);
    expect(reponse.body[0]).toEqual({
      id: 'sql-mars',
      formationId: 'sql-analyse',
      debut: '2027-03-15',
      fin: '2027-03-16',
      capacite: 12,
      placesRestantes: 12,
    });
  });

  it('ouvre une session', async () => {
    const reponse = await ouvrir('sql-analyse', juin);

    expect(reponse.status).toBe(201);
    expect(reponse.body).toMatchObject({ ...juin, placesRestantes: 12 });
  });

  it('refuse une fin qui précède le début', async () => {
    const reponse = await ouvrir('sql-analyse', { ...juin, fin: '2027-06-01' });

    expect(reponse.status).toBe(400);
    expect(reponse.body.details[0].champ).toBe('fin');
  });

  it('refuse une session sans place (R5)', async () => {
    const reponse = await ouvrir('sql-analyse', { ...juin, capacite: 0 });

    expect(reponse.status).toBe(400);
  });

  it('répond 404 pour une formation inconnue', async () => {
    expect((await ouvrir('inconnue', juin)).status).toBe(404);
  });
});
