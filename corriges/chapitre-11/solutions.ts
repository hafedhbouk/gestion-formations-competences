import type {
  CompetenceVisee, Formation, Inscription, Session,
} from '../../etapes/chapitre-11/catalogue/src/modele.ts';

// Exercice 2
export function trouverFormation(
  formations: readonly Formation[],
  id: string,
): Formation | undefined {
  return formations.find((formation) => formation.id === id);
}

// Exercice 3
export function lireCapacite(valeur: unknown): number | undefined {
  if (typeof valeur !== 'string' || valeur.trim() === '') return undefined;
  const nombre = Number(valeur);
  return Number.isInteger(nombre) && nombre >= 1 ? nombre : undefined;
}

// Exercice 5
export type DecisionValidation =
  | { acceptee: true }
  | {
    acceptee: false;
    motif:
      | 'inscription-annulee'
      | 'session-non-terminee'
      | 'hors-cadre';
  };

export function deciderValidation(
  demande: {
    session: Session;
    inscription: Inscription;
    competenceId: string;
    formateurId: string;
  },
  visees: readonly CompetenceVisee[],
  jour: string,
): DecisionValidation {
  const { session, inscription, competenceId, formateurId } = demande;
  const visee = visees.some((v) => (
    v.formationId === session.formationId && v.competenceId === competenceId
  ));
  if (
    !visee
    || session.formateurId !== formateurId
    || inscription.sessionId !== session.id
  ) {
    return { acceptee: false, motif: 'hors-cadre' };
  }
  if (inscription.statut === 'annulee') {
    return { acceptee: false, motif: 'inscription-annulee' };
  }
  if (jour <= session.fin) {
    return { acceptee: false, motif: 'session-non-terminee' };
  }
  return { acceptee: true };
}
