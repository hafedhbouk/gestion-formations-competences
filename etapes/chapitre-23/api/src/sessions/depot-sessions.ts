import type { Session } from './session.js';

export interface DepotSessions {
  listerPourFormation(formationId: string): Promise<Session[]>;
  enregistrer(session: Session): Promise<void>;
}

export const DEPOT_SESSIONS = Symbol('DEPOT_SESSIONS');
