import type { Session, SessionComptee } from './session.js';

export interface DepotSessions {
  listerPourFormation(formationId: string): Promise<SessionComptee[]>;
  ajouter(session: Session): Promise<void>;
}

export const DEPOT_SESSIONS = Symbol('DEPOT_SESSIONS');
