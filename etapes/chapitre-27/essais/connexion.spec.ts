import { expect, type Page, test } from '@playwright/test';

async function seConnecter(page: Page, id: string) {
  await page.getByLabel('Adresse électronique').fill(`${id}@centre.example`);
  await page.getByLabel('Mot de passe').fill('demonstration seulement');
  await page.getByRole('button', { name: 'Se connecter' }).click();
}

test('réserver une place, puis la libérer (US2, US3)', async ({ page }) => {
  await page.goto('/formations/f4/inscription');
  await seConnecter(page, 'a5');
  await page.getByRole('radio').check();
  await page.getByRole('button', { name: 'Demander une place' }).click();
  await expect(page.getByText('Votre place est réservée.')).toBeFocused();

  await page.getByRole('link', { name: 'Mes inscriptions' }).click();
  await page.getByRole('button', { name: /Annuler .*Git/ }).click();

  await expect(page.getByText('Inscription annulée').first()).toBeVisible();
  await expect(
    page.getByRole('button', { name: /Annuler .*Git/ }),
  ).toBeHidden();
});

test('deux onglets rechargés ensemble gardent la personne', async ({
  page,
  context,
}) => {
  await page.goto('/connexion');
  await seConnecter(page, 'a1');
  await expect(page.getByText('Amina Trabelsi')).toBeVisible();
  const second = await context.newPage();
  await second.goto('/catalogue');

  for (let essai = 0; essai < 5; essai += 1) {
    await Promise.all([page.reload(), second.reload()]);
    await expect(page.getByText('Amina Trabelsi')).toBeVisible();
    await expect(second.getByText('Amina Trabelsi')).toBeVisible();
  }
});
