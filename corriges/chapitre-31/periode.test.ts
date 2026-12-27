// Lancer : node --test corriges/chapitre-31/
import { deepStrictEqual } from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { executer } from '../../demos/chapitre-31/executer.ts';
import { TACHE } from '../../demos/chapitre-31/taches/periode.ts';
import { libellerPeriode } from './periode.ts';

const code = readFileSync(new URL('periode.ts', import.meta.url), 'utf8');

test('les six cas du centre réussissent', () => {
  deepStrictEqual(
    executer(code, 'periode'),
    TACHE.cas.map(() => true),
  );
});

for (const [debut, fin] of [
  ['2027-02-30', '2027-03-02'],
  ['2027-02-27', '2027-02-29'],
  ['2027-13-01', '2027-13-02'],
  ['bientôt', 'plus tard'],
] as const)
  test(`refuse ${debut} et ${fin}`, () => {
    let erreur: unknown;
    try {
      libellerPeriode(debut, fin);
    } catch (recue) {
      erreur = recue;
    }
    deepStrictEqual(erreur instanceof RangeError, true);
  });

test('accepte le 29 février d’une année bissextile', () => {
  deepStrictEqual(
    libellerPeriode('2028-02-29', '2028-02-29'),
    'le 29 février 2028',
  );
});
