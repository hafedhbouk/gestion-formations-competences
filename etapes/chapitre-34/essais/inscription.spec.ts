import { randomUUID } from 'node:crypto';
import {
  annuler,
  arriver,
  creerApprenant,
  expect,
  inscrire,
  MOT_DE_PASSE,
  test,
} from './outils.ts';

test('un visiteur crée son compte et réserve la dernière place (US2)', async ({
  page,
  session,
}) => {
  await test.step('choisir une session', async () => {
    await page.goto(`/formations/${session.formationId}`);
    await page.getByRole('link', { name: /S'inscrire/ }).click();
  });

  await test.step('créer un compte', async () => {
    const courriel = `${randomUUID().slice(0, 8)}@essai.example`;
    await page.getByRole('link', { name: 'Créer un compte' }).click();
    await page.getByLabel('Prénom et nom').fill('Nadia Ferchichi');
    await page.getByLabel('Adresse électronique').fill(courriel);
    await page.getByLabel('Mot de passe').fill(MOT_DE_PASSE);
    await page.getByRole('button', { name: 'Créer mon compte' }).click();
  });

  await test.step('réserver', async () => {
    await expect(page.getByRole('radio')).toBeChecked();
    await page.getByRole('button', { name: 'Demander une place' }).click();
    await expect(page.getByText('Votre place est réservée.')).toBeVisible();
  });

  await page.getByRole('link', { name: 'Revoir la formation' }).click();
  await expect(page.getByRole('cell', { name: 'Complète' })).toBeVisible();
  await page.getByRole('link', { name: 'Mes inscriptions' }).click();
  await expect(page.getByRole('listitem')).toContainText([session.titre]);
});

test('une place prise entre-temps est refusée avec une explication', async ({
  page,
  request,
  session,
  apprenant,
}) => {
  const adresse = `/formations/${session.formationId}/inscription`;
  await arriver(page, apprenant.courriel, adresse);
  await page.getByRole('radio').check();

  await inscrire(request, await creerApprenant(request), session.sessionId);
  await page.getByRole('button', { name: 'Demander une place' }).click();

  await expect(page.getByRole('alert')).toContainText('session est complète');
  await expect(page.getByLabel(/liste d'attente/)).toBeVisible();
});

test('un désistement profite à la liste d’attente (US10)', async ({
  page,
  request,
  session,
  apprenant,
}) => {
  const titulaire = await creerApprenant(request);
  await inscrire(request, titulaire, session.sessionId);

  await test.step('rejoindre la liste', async () => {
    const adresse = `/formations/${session.formationId}`;
    await arriver(page, apprenant.courriel, adresse);
    await page.getByRole('link', { name: /Liste d'attente/ }).click();
    await page.getByRole('button', { name: 'Demander une place' }).click();
    await expect(
      page.getByText("Vous êtes sur la liste d'attente."),
    ).toBeVisible();
    await page.getByRole('link', { name: 'Mes inscriptions' }).click();
    await expect(page.getByText('En attente, rang 1')).toBeVisible();
  });

  await annuler(request, titulaire);
  await page.reload();
  await expect(page.getByText('Inscription active')).toBeVisible();
});

test('annuler libère la place (US3)', async ({
  page,
  request,
  session,
  apprenant,
}) => {
  await inscrire(request, apprenant, session.sessionId);
  await arriver(page, apprenant.courriel, '/mes-inscriptions');

  await page.getByRole('button', { name: /Annuler l'inscription/ }).click();

  await expect(page.getByText('Inscription annulée')).toBeVisible();
  await page.getByRole('link', { name: session.titre }).click();
  await expect(page.getByRole('cell', { name: /libres : 1/ })).toBeVisible();
});
