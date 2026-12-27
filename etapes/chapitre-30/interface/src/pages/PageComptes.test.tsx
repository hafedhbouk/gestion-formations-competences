import { screen } from '@testing-library/react';
import { http, HttpResponse } from 'msw/http';
import { expect, it } from 'vitest';
import { ouvrir } from '../tests/ouvrir.tsx';
import { AMINA, API, INES, serveur } from '../tests/serveur.ts';

it('refuse la page à un autre rôle', () => {
  ouvrir('/comptes', AMINA);

  expect(screen.getByRole('heading', { name: 'Accès refusé' })).toBeDefined();
});

it('attribue un rôle, sauf à soi-même', async () => {
  const recus: unknown[] = [];
  serveur.use(
    http.patch(`${API}/utilisateurs/:id`, async ({ params, request }) => {
      recus.push(params['id'], await request.json());
      return HttpResponse.json({ ...AMINA, role: 'formateur' });
    }),
  );
  const personne = ouvrir('/comptes', INES);
  const role = await screen.findByLabelText('Rôle de Amina Trabelsi');

  await personne.selectOptions(role, 'formateur');

  expect(recus).toEqual(['a1', { role: 'formateur' }]);
  expect(
    screen.getByLabelText('Rôle de Ines Dridi').hasAttribute('disabled'),
  ).toBe(true);
});

it('demande la suite à partir de la dernière adresse', async () => {
  const page = Array.from({ length: 20 }, (_, i) => ({
    ...AMINA,
    id: `p${i}`,
    courriel: `p${i}@centre.example`,
  }));
  serveur.use(
    http.get(`${API}/utilisateurs`, ({ request }) => {
      const apres = new URL(request.url).searchParams.get('apres');
      return HttpResponse.json(apres === 'p19@centre.example' ? [INES] : page);
    }),
  );
  const personne = ouvrir('/comptes', INES);

  await personne.click(
    await screen.findByRole('button', { name: 'Afficher la suite' }),
  );

  expect(await screen.findByLabelText('Rôle de Ines Dridi')).toBeDefined();
  expect(
    screen.queryByRole('button', { name: 'Afficher la suite' }),
  ).toBeNull();
});
