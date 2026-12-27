import { DepotMemoire } from '../commun/depot-memoire.ts';
import type { DepotInscriptions } from './depot-inscriptions.ts';
import type { Inscription } from './inscription.ts';

export class DepotInscriptionsMemoire
  extends DepotMemoire<Inscription>
  implements DepotInscriptions {
  listerPourSession(sessionId: string): Inscription[] {
    return this.lister().filter((i) => i.sessionId === sessionId);
  }
}
