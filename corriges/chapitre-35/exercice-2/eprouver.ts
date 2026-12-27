// Depuis la racine : BASE_ESSAIS=… node corriges/chapitre-35/exercice-2/eprouver.ts
// Abîme le service, lance les contrôles, puis remet le fichier d'origine.
import { spawnSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";

const FICHIER = "api/src/attestations/attestations.service.ts";
const FAUTES = [
  ["sans verrou", ".forNoKeyUpdate()", ""],
  ["toujours valable", "lignes.every(", "true || lignes.every("],
  ["jamais la même", "if (deja) return", "if (false && deja) return"],
  ["refus oublié", "validations.length === 0", "false"],
  ["identifiant montré", "...contenu,", "...contenu, sessionId,"],
] as const;

const origine = readFileSync(FICHIER, "utf8");
const lancer = () => {
  const options = "run --config vitest.config.base.ts test/base/attestations";
  const { stdout } = spawnSync("npx", ["vitest", ...options.split(" ")], {
    cwd: "api",
    encoding: "utf8",
  });
  return [...stdout.matchAll(/× (scénario \d+)/g)].map(([, nom]) => nom);
};

try {
  for (const [nom, avant, apres] of FAUTES) {
    if (!origine.includes(avant)) throw new Error(`Introuvable : ${avant}`);
    writeFileSync(FICHIER, origine.replace(avant, apres));
    const echecs = [...new Set(lancer())];
    console.log(`${nom} : ${echecs.join(", ") || "AUCUN CONTRÔLE NE LE VOIT"}`);
  }
} finally {
  writeFileSync(FICHIER, origine);
}
