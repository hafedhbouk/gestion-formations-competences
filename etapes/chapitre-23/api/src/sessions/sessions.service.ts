import { randomUUID } from 'node:crypto';
import { Inject, Injectable } from '@nestjs/common';
import { FormationsService } from '../formations/formations.service.js';
import { DEPOT_SESSIONS, type DepotSessions } from './depot-sessions.js';
import type { NouvelleSession, Session, SessionProposee } from './session.js';

@Injectable()
export class SessionsService {
  constructor(
    private readonly formations: FormationsService,
    @Inject(DEPOT_SESSIONS) private readonly depot: DepotSessions,
  ) {}

  async lister(formationId: string): Promise<SessionProposee[]> {
    await this.formations.trouver(formationId);
    const sessions = await this.depot.listerPourFormation(formationId);
    return sessions.map((s) => this.proposer(s));
  }

  async ouvrir(
    formationId: string,
    nouvelle: NouvelleSession,
  ): Promise<SessionProposee> {
    await this.formations.trouver(formationId);
    const session: Session = { id: randomUUID(), formationId, ...nouvelle };
    await this.depot.enregistrer(session);
    return this.proposer(session);
  }

  // Aucune inscription n'existe encore ici : le chapitre 24 les comptera.
  private proposer(session: Session): SessionProposee {
    return { ...session, placesRestantes: session.capacite };
  }
}
