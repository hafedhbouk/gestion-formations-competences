export function placesRestantes(session) {
  return session.capacite - session.inscrits;
}

// Règles R1 et R3 : il reste une place et la session n'a pas commencé.
export function estOuverte(session, jour) {
  return placesRestantes(session) > 0 && session.debut > jour;
}

export function prochaineSession(formation, jour) {
  return formation.sessions
    .filter((session) => estOuverte(session, jour))
    .toSorted((a, b) => a.debut.localeCompare(b.debut))
    .at(0);
}

export function resumer(formations, jour) {
  return formations
    .map((formation) => ({
      titre: formation.titre,
      heures: formation.heures,
      prochaine: prochaineSession(formation, jour),
    }))
    .filter((resume) => resume.prochaine !== undefined)
    .toSorted((a, b) => a.prochaine.debut.localeCompare(b.prochaine.debut));
}

export function heuresParDomaine(formations) {
  return formations.reduce((totaux, { domaine, heures }) => ({
    ...totaux,
    [domaine]: (totaux[domaine] ?? 0) + heures,
  }), {});
}

// Règle R1 : une nouvelle session est renvoyée, l'ancienne reste intacte.
export function ajouterInscription(session) {
  if (placesRestantes(session) <= 0) return session;
  return { ...session, inscrits: session.inscrits + 1 };
}
