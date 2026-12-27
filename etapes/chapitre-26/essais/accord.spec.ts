import { expect, test } from '@playwright/test';
import { schemaFormation } from '../interface/src/formations/formation.ts';
import { creerSchemaSession } from '../interface/src/sessions/schema.ts';
import { schemaSessionProposee } from '../interface/src/sessions/session.ts';

// Les vraies réponses de l'API, lues avec les schémas de l'interface.
test('les réponses conviennent à l’interface', async ({ request }) => {
  const formations = await (await request.get('/api/formations')).json();
  const sessions = await (
    await request.get('/api/formations/f1/sessions')
  ).json();

  expect(formations.length).toBeGreaterThan(0);
  expect(sessions.length).toBeGreaterThan(0);
  for (const f of formations) schemaFormation.parse(f);
  for (const s of sessions) schemaSessionProposee.parse(s);
});

test('l’API accepte la session préparée par l’interface', async ({
  request,
}) => {
  const session = creerSchemaSession(() => '2027-01-01').parse({
    debut: '2027-06-07',
    fin: '2027-06-08',
    capacite: '12',
  });
  const connexion = await request.post('/api/connexion', {
    data: {
      courriel: 'u1@centre.example',
      motDePasse: 'demonstration seulement',
    },
  });
  const { jeton } = await connexion.json();

  const reponse = await request.post('/api/formations/absente/sessions', {
    headers: { authorization: `Bearer ${jeton}` },
    data: session,
  });

  // 404, et non 400 : le corps est valide, seule la formation manque.
  expect(reponse.status()).toBe(404);
});
