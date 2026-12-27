import { screen } from '@testing-library/react';
import { http, HttpResponse } from 'msw/http';
import { expect, it } from 'vitest';
import { ouvrir } from '../tests/ouvrir.tsx';
import { AMINA, API, serveur } from '../tests/serveur.ts';

const ADRESSE = `${API}/sessions/:id/inscriptions`;

async function choisir() {
  const personne = ouvrir('/formations/f1/inscription', AMINA);
  await personne.click(await screen.findByRole('radio', { name: /12 avril/ }));
  return personne;
}

const envoyer = { name: 'Demander une place' };

it('réserve une place dans la session choisie', async () => {
  const recues: unknown[] = [];
  serveur.use(
    http.post(ADRESSE, ({ params, request }) => {
      recues.push([params['id'], request.headers.get('Authorization')]);
    }),
  );
  const personne = await choisir();

  await personne.click(screen.getByRole('button', envoyer));

  const confirmation = await screen.findByText('Votre place est réservée.');
  expect(document.activeElement).toBe(confirmation);
  expect(recues).toEqual([['s3', 'Bearer jeton']]);
});

it('propose la liste d’attente quand la session est complète', async () => {
  const personne = ouvrir('/formations/f1/inscription', AMINA);
  await personne.click(
    await screen.findByRole('radio', { name: /15 mars.*liste d'attente/ }),
  );

  await personne.click(screen.getByRole('button', envoyer));

  expect(
    await screen.findByText("Vous êtes sur la liste d'attente."),
  ).toBeDefined();
});

it('conduit vers la première erreur', async () => {
  const personne = ouvrir('/formations/f1/inscription', AMINA);

  await personne.click(await screen.findByRole('button', envoyer));

  const session = screen.getByRole('radio', {
    name: /15 mars/,
    description: 'Choisissez une session.',
  });
  expect(document.activeElement).toBe(session);
});

it.each([
  [
    409,
    { motif: 'session-complete', message: 'La session est complète.' },
    /La session est complète/,
  ],
  [503, { message: 'Maintenance' }, /Vos réponses sont conservées/],
])('après un code %i, garde le choix', async (status, corps, message) => {
  serveur.use(http.post(ADRESSE, () => HttpResponse.json(corps, { status })));
  const personne = await choisir();

  await personne.click(screen.getByRole('button', envoyer));

  expect(await screen.findByText(message)).toBeDefined();
  expect(screen.getByRole('radio', { checked: true })).toBeDefined();
});
