import type pg from 'pg';
import { afterAll, beforeAll, expect, it } from 'vitest';
import { creerBase } from './base-essai.ts';

let base: pg.Pool;
beforeAll(async () => {
  base = await creerBase();
});
afterAll(() => base.end());

const SESSION = 'INSERT INTO session (formation_id, debut, fin, capacite)';

it.each([
  [
    'R5, capacité nulle',
    `${SESSION} VALUES ('f1', '2027-09-06', '2027-09-07', 0)`,
    'capacite_minimale',
  ],
  [
    'fin avant le début',
    `${SESSION} VALUES ('f1', '2027-09-06', '2027-09-05', 12)`,
    'dates_dans_l_ordre',
  ],
  [
    'formation inconnue',
    `${SESSION} VALUES ('f9', '2027-09-06', '2027-09-07', 12)`,
    'session_formation_id_fkey',
  ],
  [
    'R2, deuxième inscription active',
    "INSERT INTO inscription (session_id, apprenant_id) VALUES ('s3', 'a1')",
    'inscription_active_unique',
  ],
  [
    'annulation sans date',
    "UPDATE inscription SET statut = 'annulee' WHERE id = 'i13'",
    'date_si_annulee',
  ],
  [
    'session encore citée',
    "DELETE FROM session WHERE id = 's3'",
    'inscription_session_id_fkey',
  ],
  [
    'courriel déjà pris',
    `INSERT INTO utilisateur (nom, courriel)
     VALUES ('A. T.', 'amina.trabelsi@centre.example')`,
    'utilisateur_courriel_key',
  ],
])('refuse : %s', async (_nom, ordre, constraint) => {
  await expect(base.query(ordre)).rejects.toMatchObject({ constraint });
});

it('accepte une réinscription après une annulation', async () => {
  const ordre = `INSERT INTO inscription (session_id, apprenant_id)
    VALUES ('s3', 'a9') RETURNING statut`;
  const { rows } = await base.query(ordre);
  expect(rows).toEqual([{ statut: 'active' }]);
});
