import { http, HttpResponse } from 'msw/http';
import { expect, it } from 'vitest';
import { acces, AMINA, API, serveur } from '../tests/serveur.ts';
import { changerAcces, lireAcces } from './acces.ts';
import { demander } from './demander.ts';

const RENOUVELER = `${API}/connexion/renouvellement`;
const expire = { motif: 'non-connecte', message: 'Connectez-vous.' };

// Une route qui n'accepte plus que le jeton « neuf ».
const reservee = http.get(`${API}/essai`, ({ request }) =>
  request.headers.get('Authorization') === 'Bearer neuf'
    ? HttpResponse.json('oui')
    : HttpResponse.json(expire, { status: 401 }),
);

it('renouvelle une seule fois pour deux requêtes refusées', async () => {
  let demandes = 0;
  serveur.use(
    reservee,
    http.post(RENOUVELER, () => {
      demandes += 1;
      return HttpResponse.json(acces(AMINA, 'neuf'), { status: 201 });
    }),
  );
  changerAcces(acces(AMINA, 'ancien'));

  const reponses = await Promise.all([demander('/essai'), demander('/essai')]);

  expect(reponses.map((r) => r.corps)).toEqual(['oui', 'oui']);
  expect(demandes).toBe(1);
});

it('oublie la personne quand le renouvellement est refusé', async () => {
  serveur.use(
    reservee,
    http.post(RENOUVELER, () => HttpResponse.json(expire, { status: 401 })),
  );
  changerAcces(acces(AMINA, 'ancien'));

  expect((await demander('/essai')).statut).toBe(401);
  expect(lireAcces()).toBeNull();
});
