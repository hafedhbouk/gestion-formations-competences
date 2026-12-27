import assert from "node:assert/strict";
import { test } from "node:test";
import { estTelegraphique } from "./telegraphique.ts";

for (const libelle of ["Enregistrer modifications", "Fusionner travaux"]) {
  test(`signale « ${libelle} »`, () => {
    assert.equal(estTelegraphique(libelle), true);
  });
}
for (const libelle of [
  "Lire un plan de requête",
  "Tester l'accessibilité avec un clavier",
  "Mettre en page un document",
]) {
  test(`accepte « ${libelle} »`, () => {
    assert.equal(estTelegraphique(libelle), false);
  });
}
test("se trompe sur un verbe pronominal : une limite connue", () => {
  assert.equal(estTelegraphique("S'exprimer devant un groupe"), true);
});
