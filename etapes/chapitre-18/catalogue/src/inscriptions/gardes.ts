import type { Inscription } from './inscription.ts';

export function estInscription(valeur: unknown): valeur is Inscription {
  if (typeof valeur !== 'object' || valeur === null) return false;
  if (!('id' in valeur) || typeof valeur.id !== 'string') return false;
  if (!('sessionId' in valeur) || typeof valeur.sessionId !== 'string') {
    return false;
  }
  if (!('apprenantId' in valeur) || typeof valeur.apprenantId !== 'string') {
    return false;
  }
  if (!('statut' in valeur)) return false;
  if (valeur.statut === 'active') return true;
  return (
    valeur.statut === 'annulee' &&
    'annuleeLe' in valeur &&
    typeof valeur.annuleeLe === 'string'
  );
}
