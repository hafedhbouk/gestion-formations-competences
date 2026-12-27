import type { Formation } from '../src/formations/formation.js';
import type { Session } from '../src/sessions/session.js';

export const FORMATIONS: Formation[] = [
  {
    id: 'api-nestjs',
    titre: 'Concevoir une API avec NestJS',
    domaine: 'developpement',
    dureeHeures: 21,
    presentation:
      "Concevoir les opérations d'un serveur, les valider et les tester.",
  },
  {
    id: 'sql-analyse',
    titre: 'Analyser des données avec SQL',
    domaine: 'donnees',
    dureeHeures: 14,
    presentation:
      'Interroger une base, croiser des tables et vérifier ses résultats.',
  },
];

export const SESSIONS: Session[] = [
  {
    id: 'sql-mars',
    formationId: 'sql-analyse',
    debut: '2027-03-15',
    fin: '2027-03-16',
    capacite: 12,
    formateurId: 'u2',
  },
  {
    id: 'sql-avril',
    formationId: 'sql-analyse',
    debut: '2027-04-12',
    fin: '2027-04-13',
    capacite: 12,
    formateurId: 'u2',
  },
];
