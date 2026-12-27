import { estFormation } from '../../etapes/chapitre-11/catalogue/src/lecture.ts';
import donnees from '../../etapes/chapitre-11/catalogue/src/donnees/formations.json'
  with { type: 'json' };
import type { Formation } from '../../etapes/chapitre-11/catalogue/src/modele.ts';

const directes: Formation[] = donnees;
const verifiees: Formation[] = donnees.filter(estFormation);
console.log(directes.length, verifiees.length);
