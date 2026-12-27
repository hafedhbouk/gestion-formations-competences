import { arriver, expect, test } from './outils.ts';

test('deux onglets rechargés ensemble gardent la personne', async ({
  page,
  context,
  apprenant,
}) => {
  await arriver(page, apprenant.courriel, '/catalogue');
  const second = await context.newPage();
  await second.goto('/catalogue');

  for (let essai = 0; essai < 5; essai += 1) {
    await Promise.all([page.reload(), second.reload()]);
    await expect(page.getByText(apprenant.nom)).toBeVisible();
    await expect(second.getByText(apprenant.nom)).toBeVisible();
  }
});
