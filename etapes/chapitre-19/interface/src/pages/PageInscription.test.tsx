import { screen } from '@testing-library/react';
import { http, HttpResponse } from 'msw/http';
import { expect, it } from 'vitest';
import { ouvrir } from '../tests/ouvrir.tsx';
import { API, serveur } from '../tests/serveur.ts';

const ADRESSE = `${API}/sessions/:id/inscriptions`;

async function remplir() {
  const personne = ouvrir('/formations/f1/inscription');
  await personne.click(await screen.findByRole('radio', { name: /12 avril/ }));
  await personne.type(screen.getByLabelText('Prénom'), 'Amina');
  await personne.type(screen.getByLabelText('Nom'), 'Trabelsi');
  await personne.type(
    screen.getByLabelText('Adresse électronique'),
    'amina@exemple.example',
  );
  return personne;
}

const envoyer = { name: 'Demander une place' };

it('réserve une place dans la session choisie', async () => {
  let session: unknown;
  serveur.use(
    http.post(ADRESSE, ({ params }) => {
      session = params['id'];
      return HttpResponse.json({ id: 'i1' }, { status: 201 });
    }),
  );
  const personne = await remplir();

  await personne.click(screen.getByRole('button', envoyer));

  const confirmation = await screen.findByText('Votre place est réservée.');
  expect(document.activeElement).toBe(confirmation);
  expect(session).toBe('s3');
});

it('conduit vers la première erreur', async () => {
  const personne = ouvrir('/formations/f1/inscription?session=s3');

  await personne.click(await screen.findByRole('button', envoyer));

  const prenom = screen.getByRole('textbox', {
    name: 'Prénom',
    description: 'Indiquez votre prénom.',
  });
  expect(document.activeElement).toBe(prenom);
});

it.each([
  [409, { motif: 'session-complete' }, 'La session est complète.'],
  [503, { message: 'Maintenance' }, /Vos réponses sont conservées/],
])('après un code %i, garde la saisie', async (status, corps, message) => {
  serveur.use(http.post(ADRESSE, () => HttpResponse.json(corps, { status })));
  const personne = await remplir();

  await personne.click(screen.getByRole('button', envoyer));

  expect(await screen.findByText(message)).toBeDefined();
  expect(screen.getByDisplayValue('Amina')).toBeDefined();
});
