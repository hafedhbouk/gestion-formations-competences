import { Refus } from '../commun/refus.js';

export interface Situation {
  debut: string;
  capacite: number;
  inscrits: number;
  dejaInscrit: boolean;
}

// Les règles R1 à R3 du cahier des charges, sans base ni HTTP.
export function verifierInscription(situation: Situation, jour: string): void {
  if (jour >= situation.debut) {
    throw new Refus('session-commencee', 'Les inscriptions sont fermées.');
  }
  if (situation.dejaInscrit) {
    throw new Refus('deja-inscrit', 'Vous êtes déjà inscrit à cette session.');
  }
  if (situation.inscrits >= situation.capacite) {
    throw new Refus('session-complete', 'La session est complète.');
  }
}
