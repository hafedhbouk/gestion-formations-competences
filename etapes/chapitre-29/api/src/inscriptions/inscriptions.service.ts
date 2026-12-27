import { Inject, Injectable } from '@nestjs/common';
import type { PersonneConnectee } from '../acces/decorateurs.js';
import { HORLOGE, type Horloge } from '../commun/horloge.js';
import { Refus } from '../commun/refus.js';
import type { ClientBase } from '../prisma/client.js';
import { BASE } from '../prisma/prisma.module.js';
import type {
  Inscription,
  Inscrit,
  MonInscription,
} from '@centre/contrats/inscription';
import { verifierInscription } from './regles.js';

const sessionInconnue = () =>
  new Refus('session-inconnue', "Cette session n'existe pas.");
const inscriptionInconnue = () =>
  new Refus('inscription-inconnue', "Cette inscription n'existe pas.");

@Injectable()
export class InscriptionsService {
  constructor(
    @Inject(BASE) private readonly base: ClientBase,
    @Inject(HORLOGE) private readonly jour: Horloge,
  ) {}

  async inscrire(sessionId: string, apprenantId: string): Promise<Inscription> {
    return this.base.transaction(async (tx) => {
      const { Session, Inscription } = tx.orm.public;

      // La ligne reste verrouillée jusqu'à la fin de la transaction.
      const session = await Session.where({ id: sessionId })
        .forNoKeyUpdate()
        .first();
      if (!session) {
        throw sessionInconnue();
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

  async listerInscrits(
    sessionId: string,
    personne: PersonneConnectee,
  ): Promise<Inscrit[]> {
    const { Session, Inscription } = this.base.orm.public;
    const session = await Session.first({ id: sessionId });
    if (!session) throw sessionInconnue();
    if (
      personne.role !== 'responsable' &&
      session.formateurId !== personne.id
    ) {
      throw new Refus('acces-refuse', "Vous n'animez pas cette session.");
    }
    const inscrits = await Inscription.where({ sessionId, statut: 'active' })
      .select('id', 'inscriteLe')
      .include('apprenant', (a) => a.select('id', 'nom'))
      .orderBy((i) => i.inscriteLe.asc())
      .all();
    // JSON n'a pas de type pour les dates : elles partent en texte.
    return inscrits.map((i) => ({
      ...i,
      inscriteLe: i.inscriteLe.toISOString(),
    }));
  }

  async listerMiennes(apprenantId: string): Promise<MonInscription[]> {
    const lignes = await this.base.orm.public.Inscription.where({ apprenantId })
      .select('id', 'statut')
      .include('session', (s) => s.include('formation'))
      .all();
    return lignes
      .flatMap(({ session, ...i }) => (session ? { ...i, session } : []))
      .toSorted((a, b) => a.session.debut.localeCompare(b.session.debut));
  }

  // La règle R4 : possible avant le début, la place est libérée.
  annuler(id: string, apprenantId: string): Promise<Inscription> {
    return this.base.transaction(async (tx) => {
      const { Inscription, Session } = tx.orm.public;
      // L'inscription d'une autre personne reste « inconnue ».
      const mienne = Inscription.where({ id, apprenantId });
      const inscription = await mienne.forNoKeyUpdate().first();
      if (!inscription) throw inscriptionInconnue();
      if (inscription.statut === 'annulee') return inscription;

      const session = await Session.first({ id: inscription.sessionId });
      const annuleeLe = this.jour();
      if (!session || annuleeLe >= session.debut) {
        throw new Refus('annulation-impossible', 'La session a commencé.');
      }
      const annulee = await mienne.updateFirst({
        statut: 'annulee',
        annuleeLe,
      });
      if (!annulee) throw inscriptionInconnue();
      return annulee;
    });
  }
}
