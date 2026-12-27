import { screen } from '@testing-library/react';
import { http, HttpResponse } from 'msw/http';
import { expect, it } from 'vitest';
import { ouvrir } from '../tests/ouvrir.tsx';
import { AMINA, API, serveur } from '../tests/serveur.ts';

async function seConnecter(adresse: string) {
  const personne = ouvrir(adresse);
  await personne.type(
    screen.getByLabelText('Adresse électronique'),
    AMINA.courriel,
  );
  await personne.type(screen.getByLabelText('Mot de passe'), 'une phrase');
  await personne.click(screen.getByRole('button', { name: 'Se connecter' }));
  return personne;
}

it('revient à la page demandée après la connexion', async () => {
  await seConnecter('/mes-inscriptions');

  expect(
    await screen.findByRole('heading', { name: 'Mes inscriptions' }),
  ).toBeDefined();
  expect(screen.getByText('Amina Trabelsi')).toBeDefined();
});

it('explique un refus sans vider le formulaire', async () => {
  const corps = {
    motif: 'identifiants-incorrects',
    message: 'Adresse ou mot de passe incorrect.',
  };
  serveur.use(
    http.post(`${API}/connexion`, () =>
      HttpResponse.json(corps, { status: 401 }),
    ),
  );
  await seConnecter('/connexion');

  expect(await screen.findByText(/mot de passe incorrect/)).toBeDefined();
  expect(screen.getByDisplayValue(AMINA.courriel)).toBeDefined();
});

it('retire le nom et le menu de la personne qui part', async () => {
  const personne = ouvrir('/mes-inscriptions', AMINA);

  await personne.click(screen.getByRole('button', { name: 'Se déconnecter' }));

  await screen.findByRole('link', { name: 'Se connecter' });
  expect(screen.queryByRole('link', { name: 'Mes inscriptions' })).toBeNull();
  expect(screen.queryByText('Amina Trabelsi')).toBeNull();
});
