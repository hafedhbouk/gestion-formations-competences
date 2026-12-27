// BASE_DEMO=postgres://… node --test route-relue.test.ts
import assert from 'node:assert/strict';
import * as fs from 'node:fs';
import type { AddressInfo } from 'node:net';
import { after, before, test } from 'node:test';
import express, { type RequestHandler } from 'express';
import { Pool } from 'pg';
import { creerRecherche } from './route-relue.ts';

const pool = new Pool({ connectionString: process.env['BASE_DEMO'] });
// À la place de la garde du chapitre 25 : le rôle vient d'un en-tête.
const reserver: RequestHandler = (req, res, next) => {
  if (req.get('x-role') === 'responsable') next();
  else res.sendStatus(403);
};
const serveur = express().use(creerRecherche(pool, reserver)).listen(0);

const chercher = (q: string, role = 'responsable') => {
  const { port } = serveur.address() as AddressInfo;
  const adresse = new URL(`http://localhost:${port}/api/apprenants`);
  adresse.searchParams.set('q', q);
  return fetch(adresse, { headers: { 'x-role': role } });
};

before(() => pool.query(fs.readFileSync('base.sql', 'utf8')));
after(async () => {
  serveur.close();
  await pool.end();
});

test('renvoie le numéro et le nom, rien de plus', async () => {
  const reponse = await chercher('ben');
  assert.deepEqual(await reponse.json(), [{ id: 1, nom: 'Amira Ben Salah' }]);
});
test('refuse une personne sans droit', async () => {
  assert.equal((await chercher('ben', 'apprenant')).status, 403);
});
test('refuse une recherche trop courte', async () => {
  assert.equal((await chercher('%')).status, 400);
});
test('ne prend pas %% pour « tout le monde »', async () => {
  assert.deepEqual(await (await chercher('%%')).json(), []);
});
test("ne trouve pas une personne qui n'est pas apprenante", async () => {
  assert.deepEqual(await (await chercher('mansour')).json(), []);
});
test('traite une injection comme un texte', async () => {
  assert.deepEqual(await (await chercher("x' OR '1'='1")).json(), []);
});
