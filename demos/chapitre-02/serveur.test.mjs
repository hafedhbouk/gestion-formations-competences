import assert from 'node:assert/strict';
import { after, before, test } from 'node:test';
import { creerServeur } from './serveur.mjs';

let serveur;
let base;
before(async () => {
  serveur = creerServeur();
  await new Promise((pret) => serveur.listen(0, pret));
  base = `http://localhost:${serveur.address().port}`;
});
after(() => serveur.close());

test('la feuille de style est revalidée avec son ETag', async () => {
  const premiere = await fetch(`${base}/style.css`);
  const etag = premiere.headers.get('etag');
  const seconde = await fetch(`${base}/style.css`, {
    headers: { 'If-None-Match': etag },
  });
  assert.equal(premiere.status, 200);
  assert.equal(seconde.status, 304);
});

test('le filtre par domaine réduit la liste', async () => {
  const reponse = await fetch(`${base}/api/formations?domaine=donnees`);
  const formations = await reponse.json();
  assert.deepEqual(formations.map((f) => f.id), ['sql-analyse']);
});

test('une création répond 201 avec une adresse utilisable', async () => {
  const reponse = await fetch(`${base}/api/formations`, {
    method: 'POST',
    body: JSON.stringify({ titre: 'Git' }),
  });
  assert.equal(reponse.status, 201);
  const relue = await fetch(base + reponse.headers.get('location'));
  assert.equal((await relue.json()).titre, 'Git');
});

test('un corps invalide répond 400, une adresse inconnue 404', async () => {
  const invalide = await fetch(`${base}/api/formations`, {
    method: 'POST',
    body: '{"titre":',
  });
  const inconnue = await fetch(`${base}/api/formations/inconnue`);
  assert.equal(invalide.status, 400);
  assert.equal(inconnue.status, 404);
});

test('la dernière place est prise, puis la session refuse', async () => {
  const demander = () =>
    fetch(`${base}/api/sessions/s1/inscriptions`, { method: 'POST' });
  assert.equal((await demander()).status, 201);
  assert.equal((await demander()).status, 409);
});
