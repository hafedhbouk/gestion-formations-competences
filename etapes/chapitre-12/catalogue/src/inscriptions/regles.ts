import type { Session } from '../sessions/session.ts';
import type { Inscription } from './inscription.ts';

export type MotifRefus =
  | 'session-commencee'
  | 'deja-inscrit'
  | 'session-complete';

export type Decision =
  | { acceptee: true }
  | { acceptee: false; motif: MotifRefus };

export function placesRestantes(
  session: Session,
  inscriptions: readonly Inscription[],
): number {
  const actives = inscriptions.filter(
    (i) => i.sessionId === session.id && i.statut === 'active',
  );
  return session.capacite - actives.length;
}

export function deciderInscription(
  session: Session,
  inscriptions: readonly Inscription[],
  apprenantId: string,
  jour: string,
): Decision {
  if (jour >= session.debut) {
    return { acceptee: false, motif: 'session-commencee' };
  }
  const dejaInscrit = inscriptions.some((i) => (
    i.sessionId === session.id
    && i.apprenantId === apprenantId
    && i.statut === 'active'
  ));
  if (dejaInscrit) return { acceptee: false, motif: 'deja-inscrit' };
  if (placesRestantes(session, inscriptions) <= 0) {
    return { acceptee: false, motif: 'session-complete' };
  }
  return { acceptee: true };
}

export function expliquer(motif: MotifRefus): string {
  switch (motif) {
    case 'session-commencee':
      return 'Les inscriptions sont fermées.';
    case 'deja-inscrit':
      return 'Vous êtes déjà inscrit à cette session.';
    case 'session-complete':
      return 'La session est complète.';
    default: {
      const oubli: never = motif;
      return oubli;
    }
  }
}
