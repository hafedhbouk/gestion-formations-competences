import { arriver, controler, demanderJeton, expect, test } from './outils.ts';

const VALIDATION = '/api/sessions/s1/competences/c1/apprenants/a1';

test('obtenir une attestation, la vérifier, puis la voir retirée (US12)', async ({
  page,
  browser,
  request,
}) => {
  const jeton = await demanderJeton(request, 'u2@centre.example');
  const headers = { Authorization: `Bearer ${jeton}` };
  await request.put(VALIDATION, { headers });

  await arriver(page, 'a1@centre.example', '/mes-inscriptions');
  await page.getByRole('button', { name: /Obtenir mon attestation/ }).click();
  await expect(page.getByText('Cette attestation est valable.')).toBeVisible();
  await controler(page);
  const code = page.url().split('/').at(-1) ?? '';

  // Sur le papier : le document, sans menu ni bouton.
  await page.emulateMedia({ media: 'print' });
  await expect(page.getByText(code)).toBeVisible();
  await expect(page.getByRole('banner')).toBeHidden();
  await expect(page.getByRole('button')).toBeHidden();

  const employeur = await browser.newPage();
  await employeur.goto('/');
  await employeur.getByRole('link', { name: 'Vérifier' }).click();
  await employeur.getByLabel('Code').fill(code.toLowerCase());
  await employeur.getByRole('button', { name: 'Vérifier' }).click();
  await expect(employeur.getByText('Amina Trabelsi')).toBeVisible();

  await request.delete(VALIDATION, { headers });
  await employeur.reload();
  await expect(employeur.getByText(/n'est plus valable/)).toBeVisible();
  await employeur.close();
});
