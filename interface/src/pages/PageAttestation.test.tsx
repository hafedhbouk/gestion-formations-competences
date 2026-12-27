import type { Attestation } from '@centre/contrats/attestation';
import { screen } from '@testing-library/react';
import { http, HttpResponse } from 'msw/http';
import { expect, test } from 'vitest';
import { ouvrir } from '../tests/ouvrir.tsx';
import { AMINA, API, serveur } from '../tests/serveur.ts';

const CODE = 'K7QF-2M9X-A0B1-C2D3';
const attestation: Attestation = {
  code: CODE,
  nom: 'Amina Trabelsi',
  formation: 'Analyser des données avec SQL',
  debut: '2026-01-10',
  fin: '2026-01-11',
  emiseLe: '2026-01-20',
  valable: true,
  competences: [
    {
      libelle: 'Lire un plan de requête',
      valideeLe: '2026-01-15',
      formateur: 'Karim Belhadj',
    },
  ],
};
const servir = (a: Attestation) =>
  serveur.use(
    http.get(`${API}/attestations/${CODE}`, () => HttpResponse.json(a)),
  );

test('un tiers saisit le code et lit le document', async () => {
  servir(attestation);
  const personne = ouvrir('/verifier');

  const champ = await screen.findByLabelText('Code de vérification');
  await personne.type(champ, 'k7qf 2m9x{Enter}');
  await screen.findByText('Un code compte 16 lettres et chiffres.');
  await personne.type(champ, ' a0b1 c2d3{Enter}');

  await screen.findByText('Cette attestation est valable.');
  screen.getByText('Amina Trabelsi');
  screen.getByText(/Lire un plan de requête, validée le .* par Karim/);
});

test('une attestation retirée le dit clairement', async () => {
  servir({ ...attestation, valable: false });
  ouvrir(`/attestations/${CODE}`);

  await screen.findByText(/n'est plus valable/);
  expect(screen.queryByText('Cette attestation est valable.')).toBeNull();
});

test('le refus explique quoi attendre', async () => {
  const message = "Aucune compétence n'est validée pour cette session.";
  serveur.use(
    http.get(`${API}/utilisateurs/moi/inscriptions`, () =>
      HttpResponse.json([
        {
          id: 'i7',
          statut: 'active',
          rang: null,
          session: {
            id: 's1',
            debut: '2026-01-10',
            fin: '2026-01-11',
            formation: { id: 'f1', titre: 'Analyser des données avec SQL' },
          },
        },
      ]),
    ),
    http.post(`${API}/sessions/s1/attestations`, () =>
      HttpResponse.json(
        { motif: 'aucune-competence-validee', message },
        { status: 409 },
      ),
    ),
  );
  const personne = ouvrir('/mes-inscriptions', AMINA);
  await personne.click(
    await screen.findByRole('button', { name: /Obtenir mon attestation/ }),
  );
  await screen.findByText(message);
});
