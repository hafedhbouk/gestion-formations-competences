import { screen } from '@testing-library/react';
import { http, HttpResponse } from 'msw/http';
import { expect, it } from 'vitest';
import { ouvrir } from '../tests/ouvrir.tsx';
import { API, serveur } from '../tests/serveur.ts';

it('filtre les formations pendant la saisie', async () => {
  const personne = ouvrir('/catalogue');
  await screen.findByRole('link', { name: /SQL/ });

  await personne.type(screen.getByRole('searchbox'), 'git');

  expect(screen.queryByRole('link', { name: /SQL/ })).toBeNull();
  expect(screen.getByRole('link', { name: /Git/ })).toBeDefined();
});

it('rend le focus à la recherche après un effacement', async () => {
  const personne = ouvrir('/catalogue?q=cuisine');

  await personne.click(
    await screen.findByRole('button', { name: 'Effacer les filtres' }),
  );

  expect(document.activeElement).toBe(screen.getByRole('searchbox'));
  expect(screen.getAllByRole('article')).toHaveLength(2);
});

it('explique une panne et permet de réessayer', async () => {
  serveur.use(
    http.get(
      `${API}/formations`,
      () => HttpResponse.json({ message: 'Maintenance' }, { status: 503 }),
      { once: true },
    ),
  );
  const personne = ouvrir('/catalogue');
  const alerte = await screen.findByRole('alert');
  expect(alerte.textContent).toContain('rencontre un problème');

  await personne.click(screen.getByRole('button', { name: 'Réessayer' }));

  expect(await screen.findAllByRole('article')).toHaveLength(2);
});
