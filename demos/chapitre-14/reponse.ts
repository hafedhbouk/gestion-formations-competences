interface Inscription {
  apprenantId: string;
}

interface Session {
  dateDebut: string;
  capacite: number;
  inscriptions: Inscription[];
}

/**
 * Indique si un apprenant peut s'inscrire à une session.
 */
export function peutSInscrire(session: Session, apprenantId: string): boolean {
  const maintenant = new Date();
  const debut = new Date(session.dateDebut);

  // Les inscriptions ferment au début de la session
  if (maintenant >= debut) {
    return false;
  }

  // La session est complète
  if (session.inscriptions.length >= session.capacite) {
    return false;
  }

  // Un apprenant ne peut pas s'inscrire deux fois
  return !session.inscriptions.some(
    (inscription) => inscription.apprenantId === apprenantId,
  );
}
