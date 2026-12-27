// Données fictives, gardées en mémoire et recréées à chaque démarrage.
export function creerDonnees() {
  return {
    formations: [
      {
        id: 'api-nestjs',
        titre: 'Construire une API avec NestJS',
        domaine: 'developpement',
        dureeHeures: 21,
      },
      {
        id: 'sql-analyse',
        titre: 'Analyser des données avec SQL',
        domaine: 'donnees',
        dureeHeures: 14,
      },
    ],
    sessions: [
      { id: 's1', formationId: 'api-nestjs', capacite: 12, inscriptions: 11 },
      { id: 's2', formationId: 'sql-analyse', capacite: 12, inscriptions: 12 },
    ],
  };
}
