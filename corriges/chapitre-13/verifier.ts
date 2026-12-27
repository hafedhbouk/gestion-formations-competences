import assert from 'node:assert/strict';
import { once } from 'node:events';
import { rm, writeFile } from 'node:fs/promises';
import { setTimeout as attendre } from 'node:timers/promises';
import { creerApi } from '../../etapes/chapitre-13/catalogue/src/api-simulee.ts';
import { ClientApi } from '../../etapes/chapitre-13/catalogue/src/client/client-api.ts';
import {
  ErreurDelai, ErreurFormat, ErreurHttp, ErreurReseau,
} from '../../etapes/chapitre-13/catalogue/src/client/erreurs.ts';
import {
  creerRecherche, importerCatalogue, lireToutesLesSessions, reessayer,
} from './solutions.ts';

const serveur = creerApi().listen(0);
await once(serveur, 'listening');
const adresse = serveur.address();
assert.ok(adresse !== null && typeof adresse === 'object');
const base = `http://localhost:${adresse.port}`;
const client = (cas = '', delai = 500) => (
  new ClientApi(`${base}${cas}/api`, delai)
);

// Le client du chapitre
assert.equal((await client().listerFormations()).length, 6);
assert.equal((await client().listerSessions('f1')).length, 3);
assert.equal((await client().inscrire('s3', 'a20')).ok, true);
assert.deepEqual(await client().inscrire('s3', 'a20'), {
  ok: false, erreur: 'deja-inscrit',
});
assert.deepEqual(await client().inscrire('absente', 'a20'), {
  ok: false, erreur: 'session-inconnue',
});
await assert.rejects(client('/lente').listerFormations(), ErreurDelai);
await assert.rejects(client('/panne').listerFormations(), ErreurHttp);
await assert.rejects(client('/invalide').listerFormations(), ErreurFormat);
await assert.rejects(
  new ClientApi('http://localhost:1/api').listerFormations(), ErreurReseau,
);
await assert.rejects(
  client('/lente').listerFormations(AbortSignal.abort()),
  { name: 'AbortError' },
);

// Exercice 2
const donnees = new URL(
  '../../etapes/chapitre-13/catalogue/src/donnees/formations.json', import.meta.url,
);
assert.equal((await importerCatalogue(donnees)).ok, true);
const essai = new URL('./essai-import.json', import.meta.url);
assert.deepEqual(await importerCatalogue(essai), {
  ok: false, erreur: 'fichier-absent',
});
for (const [texte, erreur] of [
  ['{', 'json-invalide'], ['{}', 'liste-attendue'],
  ['[{ "id": "f1" }]', 'formation-invalide'],
] as const) {
  await writeFile(essai, texte);
  assert.deepEqual(await importerCatalogue(essai), { ok: false, erreur });
}
await rm(essai);

// Exercice 3
const lues = await lireToutesLesSessions({
  listerSessions: (id) => client(id === 'f3' ? '/panne' : '')
    .listerSessions(id),
}, ['f1', 'f3', 'f5']);
assert.equal(lues.sessions.length, 4);
assert.deepEqual(lues.manquantes, ['f3']);

// Exercice 4
let appels = 0;
const fragile = async (): Promise<string> => {
  appels += 1;
  if (appels < 3) throw new ErreurHttp(503);
  return 'reçu';
};
assert.equal(await reessayer(fragile, { pause: 1 }), 'reçu');
assert.equal(appels, 3);
appels = 0;
await assert.rejects(reessayer(async () => {
  appels += 1;
  throw new ErreurHttp(404);
}, { pause: 1 }), ErreurHttp);
assert.equal(appels, 1);

// Exercice 5
const rechercher = creerRecherche(async (texte, signal) => {
  await attendre(texte === 'S' ? 60 : 10, undefined, { signal });
  return texte;
});
const [ancienne, recente] = await Promise.all([
  rechercher('S'), rechercher('SQL'),
]);
assert.equal(ancienne, undefined);
assert.equal(recente, 'SQL');

serveur.closeAllConnections();
serveur.close();
console.log('Solutions vérifiées.');
