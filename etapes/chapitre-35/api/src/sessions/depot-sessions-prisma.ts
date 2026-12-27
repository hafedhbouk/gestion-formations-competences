import { Inject, Injectable } from '@nestjs/common';
import type { ClientBase } from '../prisma/client.js';
import { BASE } from '../prisma/prisma.module.js';
import type { DepotSessions } from './depot-sessions.js';
import type { Session, SessionComptee } from './session.js';

@Injectable()
export class DepotSessionsPrisma implements DepotSessions {
  constructor(@Inject(BASE) private readonly base: ClientBase) {}

  async listerPourFormation(formationId: string): Promise<SessionComptee[]> {
    const lignes = await this.base.orm.public.Session.where({ formationId })
      .include('inscriptions', (i) => i.where({ statut: 'active' }).count())
      .orderBy((s) => s.debut.asc())
      .all();

    return lignes.map(({ inscriptions, ...session }) => ({
      ...session,
      inscrits: inscriptions,
    }));
  }

  async estFormateur(id: string): Promise<boolean> {
    const { Utilisateur } = this.base.orm.public;
    return (await Utilisateur.first({ id, role: 'formateur' })) !== null;
  }

  async ajouter(session: Session): Promise<void> {
    await this.base.orm.public.Session.create(session);
  }
}
