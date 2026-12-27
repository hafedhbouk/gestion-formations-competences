import type { Tache } from './tache.ts';

// Aucun de ces cas ne figure dans les exemples donnés au modèle.
export const TACHE: Tache = {
  fonction: 'libellerPeriode',
  cas: [
    {
      nom: 'un seul jour',
      donnees: ['2027-03-03', '2027-03-03'],
      attendu: 'le 3 mars 2027',
    },
    {
      nom: 'même mois',
      donnees: ['2027-03-03', '2027-03-05'],
      attendu: 'du 3 au 5 mars 2027',
    },
    {
      nom: 'deux mois',
      donnees: ['2027-03-30', '2027-04-02'],
      attendu: 'du 30 mars au 2 avril 2027',
    },
    {
      nom: 'deux années',
      donnees: ['2027-12-30', '2028-01-02'],
      attendu: 'du 30 décembre 2027 au 2 janvier 2028',
    },
    {
      nom: 'premier du mois',
      donnees: ['2027-03-01', '2027-03-03'],
      attendu: 'du 1er au 3 mars 2027',
    },
    {
      nom: 'dates inversées',
      donnees: ['2027-03-05', '2027-03-03'],
      attendu: null,
    },
  ],
};
