import { arriver, expect, inscrire, test } from '../../outils.ts';

// Exercice 2 : l'essai prépare son inscription et attend le résultat affiché.
test('annuler une inscription', async ({
  page,
  request,
  session,
  apprenant,
}) => {
  await inscrire(request, apprenant, session.sessionId);
  await arriver(page, apprenant.courriel, '/mes-inscriptions');
  await page.getByRole('button', { name: /Annuler l'inscription/ }).click();
  await expect(page.getByText('Inscription annulée')).toBeVisible();
});
