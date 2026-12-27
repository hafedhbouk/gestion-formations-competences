import { DepotMemoire } from '../commun/depot-memoire.ts';
import type { DepotInscriptions } from './depot-inscriptions.ts';
import type { Inscription } from './inscription.ts';

export class DepotInscriptionsMemoire
  extends DepotMemoire<Inscription>
  implements DepotInscriptions {
  async listerPourSession(sessionId: string): Promise<Inscription[]> {
    const toutes = await this.lister();
    return toutes.filter((i) => i.sessionId === sessionId);
  }
}
