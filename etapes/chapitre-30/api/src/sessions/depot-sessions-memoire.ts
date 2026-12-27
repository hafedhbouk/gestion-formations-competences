import type { DepotSessions } from './depot-sessions.js';
import type { Session, SessionComptee } from './session.js';

export class DepotSessionsMemoire implements DepotSessions {
  readonly #sessions: Map<string, Session>;

  constructor(initiales: Session[] = []) {
    this.#sessions = new Map(initiales.map((s) => [s.id, { ...s }]));
  }

  async listerPourFormation(formationId: string): Promise<SessionComptee[]> {
    return [...this.#sessions.values()]
      .filter((s) => s.formationId === formationId)
      .toSorted((a, b) => a.debut.localeCompare(b.debut))
      .map((s) => ({ ...s, inscrits: 0 }));
  }

  async estFormateur(): Promise<boolean> {
    return true;
  }

  async ajouter(session: Session): Promise<void> {
    this.#sessions.set(session.id, { ...session });
  }
}
