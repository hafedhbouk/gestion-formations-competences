import type { RefusInscription } from '../inscriptions/service-inscriptions.ts';

export type RefusApi = RefusInscription;

const MESSAGES: Record<RefusApi, string> = {
  'session-inconnue': 'Cette session n’existe pas.',
  'session-commencee': 'Les inscriptions sont fermées.',
  'deja-inscrit': 'Vous êtes déjà inscrit à cette session.',
  'session-complete': 'La session est complète.',
};

export function expliquerRefus(motif: RefusApi): string {
  return MESSAGES[motif];
}

export function estRefus(valeur: unknown): valeur is { motif: RefusApi } {
  return (
    typeof valeur === 'object' &&
    valeur !== null &&
    'motif' in valeur &&
    typeof valeur.motif === 'string' &&
    Object.hasOwn(MESSAGES, valeur.motif)
  );
}
