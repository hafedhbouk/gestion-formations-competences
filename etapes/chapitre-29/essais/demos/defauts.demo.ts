import AxeBuilder from '@axe-core/playwright';
import { type Page } from '@playwright/test';
import { arriver, expect, test } from '../outils.ts';

// Six défauts ajoutés à la page d'inscription, puis trois contrôles.
// Chaque ligne dit ce qui a trouvé le défaut dans nos essais.
const DEFAUTS = [
  {
    nom: 'aucun défaut',
    style: '',
    trouve: [],
  },
  {
    nom: 'texte du bouton trop pâle',
    style:
      'main button { background: #ddd !important; color: #fff !important }',
    trouve: ['axe'],
  },
  {
    nom: 'bandeau qui recouvre la page',
    style:
      'body::after { content: "Travaux"; position: fixed; inset: 0; color: #000; background: #fff }',
    trouve: ['parcours'],
  },
  {
    nom: 'largeur fixe',
    style: 'main form { width: 600px }',
    trouve: ['largeur'],
  },
  {
    nom: 'focus invisible',
    style: '* { outline: none !important; box-shadow: none !important }',
    trouve: [],
  },
  {
    nom: 'bouton remplacé par un div',
    script: () => {
      const bouton = document.querySelector('main form button')!;
      const div = document.createElement('div');
      div.className = bouton.className;
      div.textContent = bouton.textContent;
      div.onclick = () => bouton.closest('form')!.requestSubmit();
      bouton.after(div);
      (bouton as HTMLElement).hidden = true;
      (bouton as HTMLElement).style.display = 'none';
    },
    trouve: ['parcours'],
  },
  {
    nom: 'étiquette qui ne dit rien',
    script: () => {
      const radio = document.querySelector('main input[type=radio]')!;
      radio.closest('label')!.lastChild!.textContent = 'Choix 1';
    },
    trouve: [],
  },
];

async function parcourir(page: Page) {
  await page.getByRole('radio').check({ timeout: 2000 });
  const bouton = page.getByRole('button', { name: 'Demander une place' });
  await bouton.click({ timeout: 2000 });
  await expect(page.getByText('Votre place est réservée.')).toBeVisible();
}

for (const { nom, style, script, trouve } of DEFAUTS) {
  test(nom, async ({ page, session, apprenant }) => {
    const adresse = `/formations/${session.formationId}/inscription`;
    await arriver(page, apprenant.courriel, adresse);
    await expect(page.getByRole('radio')).toBeVisible();
    if (style) await page.addStyleTag({ content: style });
    if (script) await page.evaluate(script);

    const constats: string[] = [];
    const { violations } = await new AxeBuilder({ page }).analyze();
    if (violations.length > 0) constats.push('axe');
    console.log(
      nom,
      violations.map((v) => v.id),
    );

    await page.setViewportSize({ width: 320, height: 640 });
    const largeur = await page.evaluate(
      () => document.documentElement.scrollWidth,
    );
    if (largeur > 320) constats.push('largeur');
    await page.setViewportSize({ width: 1280, height: 720 });

    await parcourir(page).catch(() => constats.push('parcours'));
    expect(constats).toEqual(trouve);
  });
}
