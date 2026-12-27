import { estDomaine } from './domaines.ts';
import type { Formation, Inscription, Session } from './modele.ts';

export function estFormation(valeur: unknown): valeur is Formation {
  return typeof valeur === 'object' && valeur !== null
    && 'id' in valeur && typeof valeur.id === 'string'
    && 'titre' in valeur && typeof valeur.titre === 'string'
    && 'domaine' in valeur && estDomaine(valeur.domaine)
    && 'dureeHeures' in valeur && typeof valeur.dureeHeures === 'number';
}

export function estSession(valeur: unknown): valeur is Session {
  return typeof valeur === 'object' && valeur !== null
    && 'id' in valeur && typeof valeur.id === 'string'
    && 'formationId' in valeur && typeof valeur.formationId === 'string'
    && 'debut' in valeur && typeof valeur.debut === 'string'
    && 'fin' in valeur && typeof valeur.fin === 'string'
    && 'capacite' in valeur && typeof valeur.capacite === 'number'
    && Number.isInteger(valeur.capacite) && valeur.capacite >= 1
    && (!('formateurId' in valeur) || typeof valeur.formateurId === 'string');
}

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
  return valeur.statut === 'annulee'
    && 'annuleeLe' in valeur && typeof valeur.annuleeLe === 'string';
}

function enTableau(valeur: unknown): unknown[] {
  return Array.isArray(valeur) ? valeur : [];
}

export function lireFormations(valeur: unknown): Formation[] {
  return enTableau(valeur).filter(estFormation);
}

export function lireSessions(valeur: unknown): Session[] {
  return enTableau(valeur).filter(estSession);
}

export function lireInscriptions(valeur: unknown): Inscription[] {
  return enTableau(valeur).filter(estInscription);
}
