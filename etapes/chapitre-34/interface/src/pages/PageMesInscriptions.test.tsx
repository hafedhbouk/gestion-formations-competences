import type { MonInscription } from '@centre/contrats/inscription';
import { screen } from '@testing-library/react';
import { http, HttpResponse } from 'msw/http';
import { expect, it } from 'vitest';
import { ouvrir } from '../tests/ouvrir.tsx';
import { AMINA, API, serveur } from '../tests/serveur.ts';

const attente: MonInscription = {
  id: 'i9',
  statut: 'en_attente',
  rang: 2,
  session: {
    id: 's2',
    debut: '2099-03-15',
    fin: '2099-03-16',
    formation: { id: 'f1', titre: 'Analyser des données avec SQL' },
  },
};

it('montre le rang et permet de quitter la liste', async () => {
  const recus: unknown[] = [];
  serveur.use(
    http.get(`${API}/utilisateurs/moi/inscriptions`, () =>
      HttpResponse.json([attente]),
    ),
    http.patch(`${API}/inscriptions/:id`, async ({ params, request }) => {
      recus.push([params['id'], await request.json()]);
      return HttpResponse.json({
        id: 'i9',
        sessionId: 's2',
        apprenantId: 'a1',
        statut: 'annulee',
      });
    }),
  );
  const personne = ouvrir('/mes-inscriptions', AMINA);

  expect(await screen.findByText('En attente, rang 2')).toBeDefined();
  await personne.click(
    screen.getByRole('button', { name: /Quitter la liste d'attente/ }),
  );

  await expect.poll(() => recus).toEqual([['i9', { statut: 'annulee' }]]);
});
