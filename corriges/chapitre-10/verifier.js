import assert from 'node:assert/strict';
import formations from '../../etapes/chapitre-10/catalogue/donnees/formations.json'
  with { type: 'json' };
import {
  creerLimiteur, retirerInscription, tauxRemplissage, titresParDomaine,
} from './solutions.js';
import { statistiques } from './statistiques.js';

assert.equal(tauxRemplissage({ inscrits: 7, capacite: 12 }), 58);
assert.equal(tauxRemplissage({ inscrits: 0, capacite: 0 }), 0);

assert.deepEqual(titresParDomaine(formations)['données'], [
  'Analyser des données avec SQL', 'Représenter des données',
]);

const suite = retirerInscription(formations, 's3');
assert.equal(suite[0].sessions[1].inscrits, 6);
assert.equal(formations[0].sessions[1].inscrits, 7);

const essayer = creerLimiteur(2);
assert.deepEqual([essayer(), essayer(), essayer()], [true, true, false]);

console.log(statistiques(formations, '2027-04-01'));
console.log(statistiques([], '2027-04-01'));
console.log('Solutions vérifiées.');
