import type { Depot } from '../commun/depot.ts';
import type { Inscription } from './inscription.ts';

export interface DepotInscriptions extends Depot<Inscription> {
  listerPourSession(sessionId: string): Promise<Inscription[]>;
}
