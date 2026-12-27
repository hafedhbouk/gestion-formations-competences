import { readFile } from 'node:fs/promises';
import pg from 'pg';

const SERVEUR = process.env['PG_ESSAI'] ?? 'postgres://localhost:5432/postgres';
const NOM = 'centre_essai';

async function administrer(...ordres: string[]): Promise<void> {
  const client = new pg.Client({ connectionString: SERVEUR });
  await client.connect();
  for (const ordre of ordres) await client.query(ordre);
  await client.end();
}

// Crée une base neuve, réservée aux tests, avec le schéma et les données.
export async function creerBase(): Promise<pg.Pool> {
  await administrer(`DROP DATABASE IF EXISTS ${NOM}`, `CREATE DATABASE ${NOM}`);
  const adresse = new URL(SERVEUR);
  adresse.pathname = NOM;
  const pool = new pg.Pool({ connectionString: adresse.href });
  for (const fichier of ['schema.sql', 'donnees.sql']) {
    await pool.query(
      await readFile(new URL(`../${fichier}`, import.meta.url), 'utf8'),
    );
  }
  return pool;
}
