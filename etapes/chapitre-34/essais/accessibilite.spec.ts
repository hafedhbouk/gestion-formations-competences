import AxeBuilder from '@axe-core/playwright';
import { type Locator, type Page } from '@playwright/test';
import { arriver, expect, MOT_DE_PASSE, test } from './outils.ts';

const REGLES = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'];

// Personne connectée, adresse, titre attendu : une ligne par écran.
const ECRANS = [
  [null, '/', /compétences/],
  [null, '/catalogue', 'Catalogue des formations'],
  [null, '/connexion', 'Se connecter'],
  [null, '/nouveau-compte', 'Créer un compte'],
  ['a1', '/mes-inscriptions', 'Mes inscriptions'],
  ['u2', '/mes-sessions/s1', "Suivi d'une session"],
  ['u1', '/formations/nouvelle', 'Créer une formation'],
  ['u1', '/formations/f4/competences', 'Compétences visées'],
  ['u1', '/sessions', 'Sessions à venir'],
  ['u3', '/comptes', 'Comptes et rôles'],
] as const;

async function controler(page: Page) {
  const { violations } = await new AxeBuilder({ page })
    .withTags(REGLES)
    .analyze();
  const constats = violations.map(
    ({ id, nodes }) => `${id} : ${nodes.map((n) => n.target).join(', ')}`,
  );
  expect(constats).toEqual([]);
}

for (const [compte, adresse, titre] of ECRANS) {
  test(`${adresse} : règles WCAG et largeur de 320 px`, async ({ page }) => {
    if (compte) await arriver(page, `${compte}@centre.example`, adresse);
    else await page.goto(adresse);
    const principal = page.getByRole('main');
    await expect(principal.getByRole('heading', { level: 1 })).toHaveText(
      titre,
    );
    await expect(principal.getByText('Chargement')).toHaveCount(0);

    await controler(page);
    await page.setViewportSize({ width: 320, height: 640 });
    const largeur = () =>
      page.evaluate(() => document.documentElement.scrollWidth);
    await expect.poll(largeur).toBeLessThanOrEqual(320);
  });
}

// Avance avec Tab jusqu'à l'élément attendu, comme une personne au clavier.
async function atteindre(page: Page, cible: Locator) {
  await expect(cible).toBeVisible();
  for (let appui = 0; appui < 30; appui += 1) {
    await page.keyboard.press('Tab');
    if (await cible.evaluate((e) => e === document.activeElement)) return;
  }
  throw new Error(`Élément hors d'atteinte au clavier : ${cible.toString()}`);
}

test("s'inscrire au clavier sur 320 px, message compris (Q2)", async ({
  page,
  session,
  apprenant,
}) => {
  await page.setViewportSize({ width: 320, height: 640 });
  await page.goto(`/formations/${session.formationId}/inscription`);

  await atteindre(page, page.getByLabel('Adresse électronique'));
  await page.keyboard.type(apprenant.courriel);
  await atteindre(page, page.getByLabel('Mot de passe'));
  await page.keyboard.type(MOT_DE_PASSE);
  await page.keyboard.press('Enter');

  await atteindre(page, page.getByRole('radio'));
  await page.keyboard.press('Space');
  await atteindre(page, page.getByRole('button', { name: 'Demander' }));
  await controler(page);
  await page.keyboard.press('Enter');

  await expect(page.getByText('Votre place est réservée.')).toBeInViewport();
  await controler(page);
});
