import { estDomaine } from './domaines.ts';
import type { Formation } from './formation.ts';

export function estFormation(valeur: unknown): valeur is Formation {
  return (
    typeof valeur === 'object' &&
    valeur !== null &&
    'id' in valeur &&
    typeof valeur.id === 'string' &&
    'titre' in valeur &&
    typeof valeur.titre === 'string' &&
    'domaine' in valeur &&
    estDomaine(valeur.domaine) &&
    'dureeHeures' in valeur &&
    typeof valeur.dureeHeures === 'number'
  );
}
