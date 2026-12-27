import { Refus } from '../commun/refus.js';

export interface Situation {
  debut: string;
  capacite: number;
  inscrits: number;
  // Le statut de la personne dans cette session, si elle y figure.
  statut?: 'active' | 'en_attente' | undefined;
}

// Les règles R2 et R3, communes à l'inscription et à l'attente.
function verifierDemande({ debut, statut }: Situation, jour: string): void {
  if (jour >= debut) {
    throw new Refus('session-commencee', 'Les inscriptions sont fermées.');
  }
  if (statut === 'active') {
    throw new Refus('deja-inscrit', 'Vous êtes déjà inscrit à cette session.');
  }
  if (statut === 'en_attente') {
    throw new Refus('deja-en-attente', 'Vous êtes déjà en attente.');
  }
}

const estComplete = ({ inscrits, capacite }: Situation) => inscrits >= capacite;

// Les règles R1 à R3 du cahier des charges, sans base ni HTTP.
export function verifierInscription(situation: Situation, jour: string): void {
  verifierDemande(situation, jour);
  if (estComplete(situation)) {
    throw new Refus('session-complete', 'La session est complète.');
  }
}

// La règle R6 : on n'attend que pour une session complète.
export function verifierAttente(situation: Situation, jour: string): void {
  verifierDemande(situation, jour);
  if (!estComplete(situation)) {
    throw new Refus('places-disponibles', 'Il reste des places.');
  }
}
