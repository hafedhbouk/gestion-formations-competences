import type { Tache } from './tache.ts';

const SESSION = ['2027-03-03', '2027-03-05'];

export const TACHE: Tache = {
  fonction: 'statutSession',
  cas: [
    {
      nom: 'veille',
      donnees: [...SESSION, '2027-03-02'],
      attendu: 'à venir',
    },
    {
      nom: 'premier jour',
      donnees: [...SESSION, '2027-03-03'],
      attendu: 'en cours',
    },
    {
      nom: 'dernier jour',
      donnees: [...SESSION, '2027-03-05'],
      attendu: 'en cours',
    },
    {
      nom: 'lendemain',
      donnees: [...SESSION, '2027-03-06'],
      attendu: 'terminée',
    },
    {
      nom: 'session d’un jour',
      donnees: ['2027-03-03', '2027-03-03', '2027-03-03'],
      attendu: 'en cours',
    },
    {
      nom: 'dates inversées',
      donnees: ['2027-03-05', '2027-03-03', '2027-03-04'],
      attendu: null,
    },
  ],
};
