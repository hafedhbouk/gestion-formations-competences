// Données fictives. « dans » compte les jours à partir du chargement.
export const MOT_DE_PASSE = 'demonstration seulement';

export const PERSONNES = [
  { id: 'a1', nom: 'Amina Trabelsi', role: 'apprenant' },
  { id: 'a2', nom: 'Bilal Gharbi', role: 'apprenant' },
  { id: 'a3', nom: 'Chaima Jaziri', role: 'apprenant' },
  { id: 'a4', nom: 'Driss Mansour', role: 'apprenant' },
  { id: 'a5', nom: 'Emna Zouari', role: 'apprenant' },
  { id: 'u1', nom: 'Salma Rekik', role: 'responsable' },
  { id: 'u2', nom: 'Karim Belhadj', role: 'formateur' },
  { id: 'u3', nom: 'Ines Dridi', role: 'administrateur' },
] as const;

export const FORMATIONS = [
  {
    id: 'f1',
    titre: 'Analyser des données avec SQL',
    domaine: 'donnees',
    dureeHeures: 14,
    presentation:
      'Interroger une base, croiser des tables et vérifier ses résultats.',
  },
  {
    id: 'f2',
    titre: 'Construire une API avec NestJS',
    domaine: 'developpement',
    dureeHeures: 21,
    presentation:
      "Concevoir les opérations d'un serveur, les valider et les tester.",
  },
  {
    id: 'f4',
    titre: 'Versionner un projet avec Git',
    domaine: 'developpement',
    dureeHeures: 7,
    presentation: "Enregistrer, fusionner et relire un travail d'équipe.",
  },
  {
    id: 'f5',
    titre: 'Rendre un site accessible',
    domaine: 'conception',
    dureeHeures: 14,
    presentation:
      'Structurer une page, contrôler les contrastes et le clavier.',
  },
] as const;

export const COMPETENCES = [
  { id: 'c1', libelle: 'Écrire une requête avec jointure' },
  { id: 'c2', libelle: 'Lire un plan de requête' },
  { id: 'c3', libelle: 'Résoudre un conflit de fusion' },
] as const;

export const VISEES = [
  { formationId: 'f1', competenceId: 'c1' },
  { formationId: 'f1', competenceId: 'c2' },
  { formationId: 'f4', competenceId: 'c3' },
] as const;

export const SESSIONS = [
  {
    id: 's1',
    formationId: 'f1',
    dans: -10,
    jours: 2,
    capacite: 12,
    formateurId: 'u2',
  },
  {
    id: 's2',
    formationId: 'f1',
    dans: 30,
    jours: 2,
    capacite: 5,
    formateurId: 'u2',
  },
  {
    id: 's3',
    formationId: 'f1',
    dans: 75,
    jours: 2,
    capacite: 12,
    formateurId: 'u2',
  },
  { id: 's5', formationId: 'f4', dans: 45, jours: 1, capacite: 12 },
  { id: 's7', formationId: 'f5', dans: 60, jours: 2, capacite: 8 },
] as const;

export const INSCRIPTIONS = [
  { id: 'i1', sessionId: 's2', apprenantId: 'a1' },
  { id: 'i2', sessionId: 's2', apprenantId: 'a2' },
  { id: 'i3', sessionId: 's2', apprenantId: 'a3' },
  { id: 'i4', sessionId: 's2', apprenantId: 'a4' },
  { id: 'i5', sessionId: 's3', apprenantId: 'a1' },
  { id: 'i6', sessionId: 's5', apprenantId: 'a2' },
  { id: 'i7', sessionId: 's1', apprenantId: 'a1' },
  { id: 'i8', sessionId: 's1', apprenantId: 'a5' },
] as const;
