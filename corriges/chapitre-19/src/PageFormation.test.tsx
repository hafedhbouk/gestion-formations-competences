import { screen, within } from '@testing-library/react';
import { http, HttpResponse } from 'msw/http';
import { expect, it } from 'vitest';
import { ouvrir } from '../../../etapes/chapitre-19/interface/src/tests/ouvrir.tsx';
import { API, serveur } from '../../../etapes/chapitre-19/interface/src/tests/serveur.ts';

const SESSIONS = `${API}/formations/:id/sessions`;

it('ne propose pas de s’inscrire à une session complète', async () => {
  ouvrir('/formations/f1');

  const complete = await screen.findByRole('row', { name: /15 mars/ });
  const libre = screen.getByRole('row', { name: /12 avril/ });

  expect(within(complete).queryByRole('link')).toBeNull();
  expect(within(complete).getByText('Complète')).toBeDefined();
  expect(within(libre).getByRole('link', { name: /12 avril/ })).toBeDefined();
});

it('distingue une liste vide d’une panne', async () => {
  serveur.use(http.get(SESSIONS, () => HttpResponse.json([])));
  ouvrir('/formations/f1');

  expect(await screen.findByText(/Aucune session n'est prévue/)).toBeDefined();
  expect(screen.queryByRole('alert')).toBeNull();
  expect(screen.queryByRole('table')).toBeNull();
});

it('garde la formation quand seules les sessions échouent', async () => {
  serveur.use(http.get(SESSIONS, () => HttpResponse.json({}, { status: 503 })));
  ouvrir('/formations/f1');

  expect(await screen.findByRole('alert')).toBeDefined();
  expect(screen.getByText(/Interroger une base/)).toBeDefined();
});
