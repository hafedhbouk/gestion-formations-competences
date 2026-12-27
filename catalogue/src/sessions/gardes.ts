import type { Session } from './session.ts';

export function estSession(valeur: unknown): valeur is Session {
  return (
    typeof valeur === 'object' &&
    valeur !== null &&
    'id' in valeur &&
    typeof valeur.id === 'string' &&
    'formationId' in valeur &&
    typeof valeur.formationId === 'string' &&
    'debut' in valeur &&
    typeof valeur.debut === 'string' &&
    'fin' in valeur &&
    typeof valeur.fin === 'string' &&
    'capacite' in valeur &&
    typeof valeur.capacite === 'number' &&
    Number.isInteger(valeur.capacite) &&
    valeur.capacite >= 1 &&
    (!('formateurId' in valeur) || typeof valeur.formateurId === 'string')
  );
}
