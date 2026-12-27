import { decrireApi } from '../src/documentation.js';
import { DepotFormationsMemoire } from '../src/formations/depot-formations-memoire.js';
import { creerApplication } from './preparation.js';

const VALIDATION =
  '/sessions/{sessionId}/competences/{competenceId}/apprenants/{apprenantId}';

it('décrit chaque opération, sa réussite et ses refus', async () => {
  const app = await creerApplication(new DepotFormationsMemoire());

  const operations = Object.entries(decrireApi(app).paths).flatMap(
    ([chemin, element]) =>
      (['get', 'post', 'put', 'patch', 'delete'] as const).flatMap(
        (methode) => {
          const operation = element[methode];
          if (!operation) return [];
          const codes = Object.keys(operation.responses).join(' ');
          const acces = operation.security ? 'réservée' : 'publique';
          return [`${methode.toUpperCase()} ${chemin} ${acces} : ${codes}`];
        },
      ),
  );

  expect(operations.toSorted()).toEqual([
    'DELETE /connexion publique : 204',
    `DELETE ${VALIDATION} réservée : 204 401 403 404`,
    'GET /attestations/{code} publique : 200 404',
    'GET /documents/{id} réservée : 200 401 403 404',
    'GET /formations publique : 200 400',
    'GET /formations/{formationId}/competences publique : 200 404',
    'GET /formations/{formationId}/sessions publique : 200 404',
    'GET /formations/{id} publique : 200 404',
    'GET /sante/prete publique : 200 503',
    'GET /sante/vivante publique : 200',
    'GET /sessions/{sessionId}/competences réservée : 200 401 403 404',
    'GET /sessions/{sessionId}/inscriptions réservée : 200 401 403 404',
    'GET /statistiques/remplissage réservée : 200 401 403',
    'GET /utilisateurs réservée : 200 400 401 403',
    'GET /utilisateurs/formateurs réservée : 200 401 403',
    'GET /utilisateurs/moi réservée : 200 401 403',
    'GET /utilisateurs/moi/competences réservée : 200 401 403',
    'GET /utilisateurs/moi/inscriptions réservée : 200 401 403',
    'GET /utilisateurs/moi/sessions réservée : 200 401 403',
    'PATCH /inscriptions/{id} réservée : 200 400 401 403 404 409',
    'PATCH /utilisateurs/{id} réservée : 200 400 401 403 404',
    'POST /connexion publique : 201 401 429',
    'POST /connexion/renouvellement publique : 201 401',
    'POST /documents/questions réservée : 200 400 401 403 429 503',
    'POST /formations réservée : 201 400 401 403 409',
    'POST /formations/{formationId}/competences/proposition réservée : 200 401 403 404 429',
    'POST /formations/{formationId}/sessions réservée : 201 400 401 403 404 409',
    'POST /sessions/{sessionId}/attente réservée : 201 401 403 404 409',
    'POST /sessions/{sessionId}/attestations réservée : 201 401 403 409',
    'POST /sessions/{sessionId}/inscriptions réservée : 201 401 403 404 409',
    'POST /utilisateurs publique : 201 400 409 429',
    'PUT /formations/{formationId}/competences réservée : 200 400 401 403 404',
    `PUT ${VALIDATION} réservée : 204 401 403 404 409`,
  ]);
  await app.close();
});
