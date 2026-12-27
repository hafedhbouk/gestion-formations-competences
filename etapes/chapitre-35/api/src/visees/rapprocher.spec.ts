import { rapprocher } from './rapprocher.js';

const LIBELLES = [
  'Écrire une requête avec jointure',
  'Lire un plan de requête',
  'Résoudre un conflit de fusion',
];

it('rapproche deux mots de même racine', () => {
  expect(rapprocher('Fusionner un travail', LIBELLES)).toEqual([
    'Résoudre un conflit de fusion',
  ]);
});

it('place en tête le libellé qui partage le plus de mots', () => {
  expect(rapprocher('Lire le PLAN d’une requete', LIBELLES)).toEqual([
    'Lire un plan de requête',
    'Écrire une requête avec jointure',
  ]);
});

it('ne voit pas un synonyme : la limite de la méthode', () => {
  expect(rapprocher('Croiser des tables avec SQL', LIBELLES)).toEqual([]);
});
