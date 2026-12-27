import type { Formation } from './formation.ts';

export const FORMATIONS: Formation[] = [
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
    id: 'f3',
    titre: 'Créer une interface avec React',
    domaine: 'developpement',
    dureeHeures: 21,
    presentation: 'Découper un écran en composants et gérer leur état.',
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
      'Structurer une page, contrôler les contrastes et le clavier, puis ' +
      'corriger les défauts trouvés avec des utilisateurs.',
  },
  {
    id: 'f6',
    titre: 'Représenter des données',
    domaine: 'donnees',
    dureeHeures: 7,
    presentation: 'Choisir un graphique et éviter les lectures trompeuses.',
  },
];
