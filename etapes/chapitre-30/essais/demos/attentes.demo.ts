import { arriver, creerApprenant, expect, inscrire, test } from '../outils.ts';

test('isVisible répond avant l’arrivée des données', async ({ page }) => {
  await page.route('**/api/formations?*', async (route) => {
    await new Promise((suite) => setTimeout(suite, 500));
    await route.continue();
  });
  await page.goto('/catalogue');
  const lien = page.getByRole('link', {
    name: 'Analyser des données avec SQL',
  });
  expect(await lien.isVisible()).toBe(false);
  await expect(lien).toBeVisible();
});

test('page.request change la personne connectée à la page', async ({
  page,
  context,
  session,
  apprenant,
}) => {
  await arriver(page, apprenant.courriel, '/mes-inscriptions');
  await expect(page.getByText(apprenant.nom)).toBeVisible();

  const autre = await creerApprenant(page.request);
  await inscrire(page.request, autre, session.sessionId);
  await page.reload();

  await expect(page.getByText(autre.nom)).toBeVisible();
  expect(await context.cookies()).toHaveLength(1);
});
