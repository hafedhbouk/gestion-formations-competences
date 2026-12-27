import type { Formation } from '../../../etapes/chapitre-16/interface/src/formations/formation.ts';

export type Tri = 'titre' | 'duree';

const COMPARER: Record<Tri, (a: Formation, b: Formation) => number> = {
  titre: (a, b) => a.titre.localeCompare(b.titre, 'fr'),
  duree: (a, b) =>
    a.dureeHeures - b.dureeHeures || a.titre.localeCompare(b.titre, 'fr'),
};

export function trier(formations: readonly Formation[], tri: Tri): Formation[] {
  return formations.toSorted(COMPARER[tri]);
}
