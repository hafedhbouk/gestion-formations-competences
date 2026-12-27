import { after, before, test } from 'node:test';
import assert from 'node:assert/strict';
import { creerServeur } from './serveur.mjs';

const serveur = creerServeur();
let adresse;
before(async () => {
  await new Promise((pret) => { serveur.listen(0, pret); });
  adresse = `http://localhost:${serveur.address().port}`;
});
after(() => serveur.close());

const valide = {
  session: 's3', prenom: 'Apprenant', nom: 'Exemple',
  courriel: 'apprenant@formations.example', objectif: '',
};
const envoyer = (champs) => fetch(`${adresse}/inscriptions`, {
  method: 'POST', body: new URLSearchParams({ ...valide, ...champs }),
});

test('les pages, le style et l\'image sont servis', async () => {
  for (const chemin of ['/', '/formation-sql.html', '/inscription.html',
    '/images/sql-480.webp', '/css/style.css']) {
    assert.equal((await fetch(adresse + chemin)).status, 200, chemin);
  }
});
test('une demande complète est acceptée', async () => {
  assert.equal((await envoyer({})).status, 201);
});
test('le serveur refuse ce que la page aurait arrêté', async () => {
  const reponse = await envoyer({ prenom: ' ', courriel: 'sans-arobase' });
  assert.equal(reponse.status, 400);
  assert.match(await reponse.text(), /prénom[^]*adresse/);
});
test('une session complète répond 409', async () => {
  assert.equal((await envoyer({ session: 's2' })).status, 409);
});
test('un fichier hors du dossier des pages reste inaccessible', async () => {
  assert.equal((await fetch(`${adresse}/..%2FREADME.md`)).status, 404);
});
