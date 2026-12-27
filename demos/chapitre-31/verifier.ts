// Usage : node --permission ... verifier.ts <tâche> <fichier proposé>
// Lancé dans un processus à part, sans accès au réseau ni à l'écriture.
import { pathToFileURL } from 'node:url';
import type { Tache } from './taches/tache.ts';

const { TACHE }: { TACHE: Tache } = await import(
  `./taches/${process.argv[2]}.ts`
);
const proposition = await import(pathToFileURL(process.argv[3]!).href);
const fonction = proposition[TACHE.fonction];

const resultats = TACHE.cas.map(({ donnees, attendu }) => {
  try {
    return fonction(...donnees) === attendu;
  } catch (erreur) {
    return attendu === null && erreur instanceof RangeError;
  }
});
console.log(JSON.stringify(resultats));
