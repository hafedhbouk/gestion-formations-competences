import type { Depot } from '../commun/depot.ts';
import type { Horloge } from '../commun/horloge.ts';
import { echec, type Resultat, succes } from '../commun/resultat.ts';
import type { Session } from '../sessions/session.ts';
import type { DepotInscriptions } from './depot-inscriptions.ts';
import type { InscriptionActive, InscriptionAnnulee } from './inscription.ts';
import type { Notificateur } from './notificateur.ts';
import { deciderInscription, type MotifRefus } from './regles.ts';

export type RefusInscription = MotifRefus | 'session-inconnue';
export type RefusAnnulation =
  | 'inscription-inconnue'
  | 'deja-annulee'
  | 'session-inconnue'
  | 'session-commencee';

export class ServiceInscriptions {
  readonly #sessions: Depot<Session>;
  readonly #inscriptions: DepotInscriptions;
  readonly #notificateur: Notificateur;
  readonly #jour: Horloge;

  constructor(
    sessions: Depot<Session>,
    inscriptions: DepotInscriptions,
    notificateur: Notificateur,
    jour: Horloge,
  ) {
    this.#sessions = sessions;
    this.#inscriptions = inscriptions;
    this.#notificateur = notificateur;
    this.#jour = jour;
  }

  async inscrire(
    sessionId: string,
    apprenantId: string,
  ): Promise<Resultat<InscriptionActive, RefusInscription>> {
    const session = await this.#sessions.trouver(sessionId);
    if (session === undefined) return echec('session-inconnue');

    const existantes = await this.#inscriptions.listerPourSession(sessionId);
    const decision = deciderInscription(
      session,
      existantes,
      apprenantId,
      this.#jour(),
    );
    if (!decision.acceptee) return echec(decision.motif);

    const id = crypto.randomUUID();
    const inscription: InscriptionActive = {
      id,
      sessionId,
      apprenantId,
      statut: 'active',
    };
    await this.#inscriptions.enregistrer(inscription);
    await this.#notificateur.confirmer(inscription);
    return succes(inscription);
  }

  async annuler(
    id: string,
  ): Promise<Resultat<InscriptionAnnulee, RefusAnnulation>> {
    const inscription = await this.#inscriptions.trouver(id);
    if (inscription === undefined) return echec('inscription-inconnue');
    if (inscription.statut === 'annulee') return echec('deja-annulee');

    const session = await this.#sessions.trouver(inscription.sessionId);
    if (session === undefined) return echec('session-inconnue');

    const jour = this.#jour();
    if (jour >= session.debut) return echec('session-commencee');

    const annulee: InscriptionAnnulee = {
      ...inscription,
      statut: 'annulee',
      annuleeLe: jour,
    };
    await this.#inscriptions.enregistrer(annulee);
    return succes(annulee);
  }
}
