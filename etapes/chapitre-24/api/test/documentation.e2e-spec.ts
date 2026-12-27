import { decrireApi } from '../src/documentation.js';
import { DepotFormationsMemoire } from '../src/formations/depot-formations-memoire.js';
import { creerApplication } from './preparation.js';

it('décrit chaque opération, sa réussite et ses refus', async () => {
  const app = await creerApplication(new DepotFormationsMemoire());

  const operations = Object.entries(decrireApi(app).paths).flatMap(
    ([chemin, { get, post }]) => [
      ...(get
        ? [`GET ${chemin} : ${Object.keys(get.responses).join(' ')}`]
        : []),
      ...(post
        ? [`POST ${chemin} : ${Object.keys(post.responses).join(' ')}`]
        : []),
    ],
  );

  expect(operations).toEqual([
    'GET /formations : 200 400',
    'POST /formations : 201 400 409',
    'GET /formations/{id} : 200 404',
    'GET /formations/{formationId}/sessions : 200 404',
    'POST /formations/{formationId}/sessions : 201 400 404',
    'POST /sessions/{sessionId}/inscriptions : 201 400 404 409 422',
  ]);
  await app.close();
});
