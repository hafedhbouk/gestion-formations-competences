import { decrireApi } from '../src/documentation.js';
import { DepotFormationsMemoire } from '../src/formations/depot-formations-memoire.js';
import { creerApplication } from './preparation.js';

it('décrit chaque opération, sa réussite et ses refus', async () => {
  const app = await creerApplication(new DepotFormationsMemoire());

  const operations = Object.entries(decrireApi(app).paths).flatMap(
    ([chemin, element]) =>
      (['get', 'post', 'patch', 'delete'] as const).flatMap((methode) => {
        const operation = element[methode];
        if (!operation) return [];
        const codes = Object.keys(operation.responses).join(' ');
        const acces = operation.security ? 'réservée' : 'publique';
        return [`${methode.toUpperCase()} ${chemin} ${acces} : ${codes}`];
      }),
  );

  expect(operations.toSorted()).toEqual([
    'DELETE /connexion publique : 204',
    'GET /formations publique : 200 400',
    'GET /formations/{formationId}/sessions publique : 200 404',
    'GET /formations/{id} publique : 200 404',
    'GET /sessions/{sessionId}/inscriptions réservée : 200 401 403 404',
    'GET /utilisateurs/moi réservée : 200 401 403',
    'PATCH /inscriptions/{id} réservée : 200 400 401 403 404 409',
    'PATCH /utilisateurs/{id} réservée : 200 400 401 403 404',
    'POST /connexion publique : 201 401 429',
    'POST /connexion/renouvellement publique : 201 401',
    'POST /formations réservée : 201 400 401 403 409',
    'POST /formations/{formationId}/sessions réservée : 201 400 401 403 404',
    'POST /sessions/{sessionId}/inscriptions réservée : 201 401 403 404 409',
    'POST /utilisateurs publique : 201 400 409 429',
  ]);
  await app.close();
});
