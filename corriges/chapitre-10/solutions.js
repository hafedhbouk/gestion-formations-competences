// Exercice 2
export function tauxRemplissage(session) {
  if (session.capacite === 0) return 0;
  return Math.round((session.inscrits / session.capacite) * 100);
}

// Exercice 3
export function titresParDomaine(formations) {
  const groupes = Object.groupBy(formations, ({ domaine }) => domaine);
  return Object.fromEntries(
    Object.entries(groupes).map(([domaine, liste]) => [
      domaine,
      liste.map(({ titre }) => titre).toSorted((a, b) => a.localeCompare(b)),
    ]),
  );
}

// Exercice 4
export function retirerInscription(formations, idSession) {
  return formations.map((formation) => ({
    ...formation,
    sessions: formation.sessions.map((session) => (
      session.id === idSession && session.inscrits > 0
        ? { ...session, inscrits: session.inscrits - 1 }
        : session
    )),
  }));
}

// Exercice 5
export function creerLimiteur(maximum) {
  let essais = 0;
  return () => {
    if (essais >= maximum) return false;
    essais += 1;
    return true;
  };
}
