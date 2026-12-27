import { Inject, Injectable } from '@nestjs/common';
import { or } from '@prisma/orm-postgres/orm-client';
import { HORLOGE, type Horloge } from '../commun/horloge.js';
import { Refus } from '../commun/refus.js';
import type { ClientBase } from '../prisma/client.js';
import { BASE } from '../prisma/prisma.module.js';
import type { Inscription } from './inscription.js';
import { verifierInscription } from './regles.js';

@Injectable()
export class InscriptionsService {
  constructor(
    @Inject(BASE) private readonly base: ClientBase,
    @Inject(HORLOGE) private readonly jour: Horloge,
  ) {}

  async inscrire(sessionId: string, demandeur: string): Promise<Inscription> {
    const apprenantId = await this.identifier(demandeur);

    return this.base.transaction(async (tx) => {
      const { Session, Inscription } = tx.orm.public;

      // La ligne reste verrouillée jusqu'à la fin de la transaction.
      const session = await Session.where({ id: sessionId })
        .forNoKeyUpdate()
        .first();
      if (!session) {
        throw new Refus('session-inconnue', "Cette session n'existe pas.");
      }

      const actives = Inscription.where({ sessionId, statut: 'active' });
      const { inscrits } = await actives.aggregate((a) => ({
        inscrits: a.count(),
      }));
      const existante = await actives.where({ apprenantId }).first();

      verifierInscription(
        { ...session, inscrits, dejaInscrit: existante !== null },
        this.jour(),
      );
      return Inscription.create({ sessionId, apprenantId });
    });
  }

  // Provisoire : le chapitre 25 prendra l'identité du compte connecté.
  private async identifier(demandeur: string): Promise<string> {
    const personne = await this.base.orm.public.Utilisateur.where((u) =>
      or(u.id.eq(demandeur), u.courriel.eq(demandeur.toLowerCase())),
    ).first();
    if (!personne) {
      throw new Refus('apprenant-inconnu', "Cet apprenant n'existe pas.");
    }
    return personne.id;
  }
}
