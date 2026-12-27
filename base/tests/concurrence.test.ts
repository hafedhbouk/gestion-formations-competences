import type pg from 'pg';
import { afterAll, beforeEach, expect, it } from 'vitest';
import { creerBase } from './base-essai.ts';

let base: pg.Pool;
beforeEach(async () => {
  await base?.end();
  base = await creerBase();
  await base.query("UPDATE session SET capacite = 7 WHERE id = 's7'");
});
afterAll(() => base.end());

const COMPTER = `SELECT count(*)::int AS inscrits FROM inscription
  WHERE session_id = 's7' AND statut = 'active'`;

// Une demande vérifie la place, réfléchit un instant, puis s'inscrit.
async function inscrire(apprenant: string, verrou: '' | 'FOR UPDATE') {
  const client = await base.connect();
  try {
    await client.query('BEGIN');
    const { rows } = await client.query(
      `SELECT capacite FROM session WHERE id = 's7' ${verrou}`,
    );
    const compte = await client.query(COMPTER);
    await client.query('SELECT pg_sleep(0.1)');
    if (compte.rows[0].inscrits < rows[0].capacite) {
      await client.query(
        "INSERT INTO inscription (session_id, apprenant_id) VALUES ('s7', $1)",
        [apprenant],
      );
    }
    await client.query('COMMIT');
  } finally {
    client.release();
  }
}

it.each([
  ['' as const, 8],
  ['FOR UPDATE' as const, 7],
])('dernière place, verrou « %s » : %i inscrits', async (verrou, inscrits) => {
  await Promise.all([inscrire('a7', verrou), inscrire('a8', verrou)]);
  const { rows } = await base.query(COMPTER);
  expect(rows).toEqual([{ inscrits }]);
});
