import type { Formation } from '../../../etapes/chapitre-18/interface/src/formations/formation.ts';

const TRIS = {
  titre: (a: Formation, b: Formation) => a.titre.localeCompare(b.titre, 'fr'),
  duree: (a: Formation, b: Formation) => a.dureeHeures - b.dureeHeures,
};

type Tri = keyof typeof TRIS;

// Une adresse se modifie à la main : toute autre valeur vaut « titre ».
export function lireTri(parametres: URLSearchParams): Tri {
  return parametres.get('tri') === 'duree' ? 'duree' : 'titre';
}

export function changerTri(parametres: URLSearchParams, tri: Tri) {
  const suivants = new URLSearchParams(parametres);
  if (tri === 'titre') suivants.delete('tri');
  else suivants.set('tri', tri);
  return suivants;
}

export const trier = (formations: readonly Formation[], tri: Tri) =>
  formations.toSorted((a, b) => TRIS[tri](a, b) || TRIS.titre(a, b));
