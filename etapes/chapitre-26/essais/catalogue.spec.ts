import { expect, test } from '@playwright/test';

test('trouver une formation et ses sessions (US1)', async ({ page }) => {
  await page.goto('/catalogue');
  await page.getByLabel('Domaine').selectOption('données');
  await expect(page.getByRole('status')).toContainText('1 sur 4');

  await page.getByRole('link', { name: /Analyser des données/ }).click();

  const sessions = page.getByRole('table', { name: 'Sessions prévues' });
  await expect(sessions.getByRole('row')).toHaveCount(4);
  await expect(
    sessions.getByText('Places libres : 1', { exact: true }),
  ).toBeVisible();
});

test('retrouver ses filtres après un retour en arrière', async ({ page }) => {
  await page.goto('/catalogue');
  await page.getByLabel('Rechercher un titre').fill('git');
  await page.getByRole('link', { name: /Versionner un projet/ }).click();
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Git');

  await page.goBack();

  await expect(page.getByLabel('Rechercher un titre')).toHaveValue('git');
});
