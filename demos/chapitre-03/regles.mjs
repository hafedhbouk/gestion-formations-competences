// Règle déduite des critères proposés par l'assistant.
export function regleReponse({ formateur, session, inscription, competence }) {
  if (session.formateur !== formateur) return 'refus';
  if (inscription.session !== session.id) return 'refus';
  if (!session.competences.includes(competence)) return 'refus';
  return 'accord';
}

// Règle déduite des critères corrigés avec le centre.
export function regleCorrigee(demande) {
  if (demande.inscription.statut === 'annulée') return 'refus';
  if (!demande.session.terminee) return 'refus';
  return regleReponse(demande);
}
