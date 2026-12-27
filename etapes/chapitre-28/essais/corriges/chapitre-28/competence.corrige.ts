import { arriver, demanderJeton, expect, test } from '../../outils.ts';

// Exercice 3 : l'essai remet lui-même la compétence dans son état initial.
test('valider une compétence, autant de fois que voulu', async ({
  page,
  request,
}) => {
  const jeton = await demanderJeton(request, 'u2@centre.example');
  const reponse = await request.delete(
    '/api/sessions/s1/competences/c2/apprenants/a5',
    { headers: { Authorization: `Bearer ${jeton}` } },
  );
  expect(reponse.status()).toBe(204);

  await arriver(page, 'u2@centre.example', '/mes-sessions/s1');
  const acquis = page.getByRole('checkbox', { name: /plan de requête, Emna/ });
  await expect(acquis).not.toBeChecked();
  await acquis.click();
  await expect(acquis).toBeChecked();
});
