import type { INestApplication } from '@nestjs/common';
import request from 'supertest';
import type { App } from 'supertest/types.js';
import type { Role } from '@centre/contrats/compte';
import { decrireApi } from '../../src/documentation.js';
import { enTete } from '../connecter.js';
import { creerApplication, ouvrirBase, remettreAZero } from './preparation.js';

const PERSONNES: Record<Role, string> = {
  apprenant: 'a1',
  formateur: 'u2',
  responsable: 'u1',
  administrateur: 'u3',
};
const TOUS = Object.keys(PERSONNES) as Role[];

const VALIDATION =
  'PUT /sessions/{sessionId}/competences/{competenceId}/apprenants/{apprenantId}';

// Une ligne par opération réservée, tirée du cahier des charges.
const DROITS: [string, Role[]][] = [
  ['POST /formations', ['responsable']],
  ['POST /formations/{formationId}/sessions', ['responsable']],
  ['PUT /formations/{formationId}/competences', ['responsable']],
  ['POST /sessions/{sessionId}/attestations', ['apprenant']],
  ['POST /formations/{formationId}/competences/proposition', ['responsable']],
  ['POST /sessions/{sessionId}/inscriptions', ['apprenant']],
  ['POST /sessions/{sessionId}/attente', ['apprenant']],
  ['GET /sessions/{sessionId}/inscriptions', ['formateur', 'responsable']],
  ['PATCH /inscriptions/{id}', ['apprenant']],
  ['GET /sessions/{sessionId}/competences', ['formateur']],
  [VALIDATION, ['formateur']],
  [VALIDATION.replace('PUT', 'DELETE'), ['formateur']],
  ['GET /statistiques/remplissage', ['responsable']],
  ['POST /documents/questions', TOUS],
  ['GET /documents/{id}', TOUS],
  ['GET /utilisateurs', ['administrateur']],
  ['GET /utilisateurs/formateurs', ['responsable']],
  ['GET /utilisateurs/moi', TOUS],
  ['GET /utilisateurs/moi/competences', ['apprenant']],
  ['GET /utilisateurs/moi/inscriptions', ['apprenant']],
  ['GET /utilisateurs/moi/sessions', ['formateur']],
  ['PATCH /utilisateurs/{id}', ['administrateur']],
];

describe('Droits', () => {
  const base = ouvrirBase();
  let app: INestApplication<App>;

  beforeAll(async () => {
    app = await creerApplication(base);
    await remettreAZero(base);
  });
  afterAll(() => app.close());

  const appeler = (operation: string, enTetes = {}) => {
    const [methode, chemin] = operation.split(' ') as [string, string];
    const adresse = chemin.replace('{sessionId}', 's2').replace(/{\w+}/g, 'x');
    const client = request(app.getHttpServer());
    return client[methode.toLowerCase() as 'get'](adresse).set(enTetes);
  };

  it('couvre toutes les opérations réservées', () => {
    const reservees: string[] = [];
    for (const [chemin, operations] of Object.entries(decrireApi(app).paths)) {
      for (const methode of [
        'get',
        'post',
        'put',
        'patch',
        'delete',
      ] as const) {
        if (!operations[methode]?.security) continue;
        reservees.push(`${methode.toUpperCase()} ${chemin}`);
      }
    }
    expect(DROITS.map(([o]) => o).toSorted()).toEqual(reservees.toSorted());
  });

  describe.each(DROITS)('%s', (operation, permis) => {
    it('demande de se connecter', async () => {
      expect((await appeler(operation)).status).toBe(401);
    });

    it.each(TOUS)('%s', async (role) => {
      const personne = await enTete(app, role, PERSONNES[role]);
      const { status } = await appeler(operation, personne);

      if (permis.includes(role)) expect([401, 403]).not.toContain(status);
      else expect(status).toBe(403);
    });
  });
});
