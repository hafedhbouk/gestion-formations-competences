import type { NouvelleSession } from '@centre/contrats/session';

// Ce que l'application conserve ; formateurId ne sort pas de l'API.
export interface Session extends NouvelleSession {
  id: string;
  formationId: string;
}

export interface SessionComptee extends Omit<Session, 'formateurId'> {
  inscrits: number;
}
