import { randomUUID } from 'node:crypto';
import { arriver, dans, expect, test } from './outils.ts';

test('créer une formation et ouvrir une session (US4)', async ({ page }) => {
  const titre = `Formation ${randomUUID().slice(0, 8)}`;
  await arriver(page, 'u1@centre.example', '/formations/nouvelle');
  await page.getByLabel('Titre').fill(titre);
  await page.getByLabel('Domaine').selectOption('réseaux');
  await page.getByLabel('Durée en heures').fill('7');
  await page.getByLabel('Présentation').fill('Créée par un essai.');
  await page.getByRole('button', { name: 'Créer la formation' }).click();
  await expect(page.getByText(/est au catalogue/)).toBeVisible();

  await page.getByRole('link', { name: 'Catalogue' }).click();
  await page.getByRole('link', { name: titre }).click();
  await page.getByRole('link', { name: 'Ouvrir une session' }).click();
  await page.getByLabel('Premier jour').fill(dans(50));
  await page.getByLabel('Dernier jour').fill(dans(51));
  await page.getByLabel('Nombre de places').fill('8');
  await page.getByLabel('Formateur').selectOption('Karim Belhadj');
  await page.getByRole('button', { name: 'Ouvrir la session' }).click();
  await expect(page.getByText('La session est ouverte.')).toBeVisible();

  await page.getByRole('link', { name: 'Sessions' }).click();
  const ligne = page.getByRole('row', { name: titre });
  await expect(ligne).toContainText('0 sur 8');
});

// Aucun modèle n'est configuré ici : l'essai porte sur la solution de repli.
test('choisir des compétences sans modèle (US11)', async ({
  page,
  session,
}) => {
  const adresse = `/formations/${session.formationId}/competences`;
  await arriver(page, 'u1@centre.example', adresse);
  await page.getByRole('button', { name: 'Proposer' }).click();
  await expect(
    page.getByText(/n'a pas répondu|Aucune proposition/),
  ).toBeVisible();

  const libelle = `Relire le plan ${session.formationId.slice(0, 8)}`;
  await page.getByLabel('Autre compétence').fill(libelle);
  await page.getByRole('button', { name: 'Ajouter' }).click();
  await page.getByRole('button', { name: /Enregistrer/ }).click();
  await expect(page.getByText('La liste est enregistrée.')).toBeVisible();

  await page.reload();
  const cochee = page.getByRole('checkbox', { name: libelle });
  await expect(cochee).toBeChecked();
});

// Seul essai qui modifie les données de démonstration : Emna, session s1.
test('valider une compétence, que son apprenante retrouve (US7, US8)', async ({
  page,
  browser,
}) => {
  await arriver(page, 'u2@centre.example', '/mes-sessions/s1');
  const acquis = page.getByRole('checkbox', { name: /plan de requête, Emna/ });
  await acquis.click();
  await expect(acquis).toBeChecked();

  const chezEmna = await browser.newPage();
  await arriver(chezEmna, 'a5@centre.example', '/mes-inscriptions');

  const validee = chezEmna.getByText(/Lire un plan de requête, validée/);
  await expect(validee).toContainText('Karim Belhadj');
  await chezEmna.close();
});

test('un nouveau rôle ouvre de nouveaux écrans (US6)', async ({
  page,
  browser,
  apprenant,
}) => {
  await arriver(page, 'u3@centre.example', '/comptes');
  const role = page.getByLabel(`Rôle de ${apprenant.nom}`);
  const suite = page.getByRole('button', { name: 'Afficher la suite' });
  await expect(role.or(suite).first()).toBeVisible();
  while (!(await role.isVisible())) await suite.click();
  const reponse = page.waitForResponse(/api\/utilisateurs\/.+/);
  await role.selectOption('formateur');
  expect((await reponse).status()).toBe(200);

  const chezLui = await browser.newPage();
  await arriver(chezLui, apprenant.courriel, '/mes-sessions');

  await expect(chezLui.getByText(/Aucune session ne vous/)).toBeVisible();
  await chezLui.close();
});
