import type { Domaine, Formation } from '@centre/contrats/formation';
import { estDomaine } from './formation.ts';

export type Filtres = {
  texte: string;
  domaine: Domaine | 'tous';
  suiviesSeulement: boolean;
};

export const SANS_FILTRE: Filtres = {
  texte: '',
  domaine: 'tous',
  suiviesSeulement: false,
};

export function lireFiltres(parametres: URLSearchParams): Filtres {
  const domaine = parametres.get('domaine') ?? '';
  return {
    texte: parametres.get('q') ?? '',
    domaine: estDomaine(domaine) ? domaine : 'tous',
    suiviesSeulement: parametres.has('suivies'),
  };
}

export function ecrireFiltres(filtres: Filtres): Record<string, string> {
  return {
    ...(filtres.texte && { q: filtres.texte }),
    ...(filtres.domaine !== 'tous' && { domaine: filtres.domaine }),
    ...(filtres.suiviesSeulement && { suivies: 'oui' }),
  };
}

const simplifier = (texte: string) =>
  texte
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase();

export function filtrer(
  formations: readonly Formation[],
  { texte, domaine, suiviesSeulement }: Filtres,
  suivies: readonly string[],
): Formation[] {
  const recherche = simplifier(texte.trim());
  return formations.filter(
    (f) =>
      simplifier(f.titre).includes(recherche) &&
      (domaine === 'tous' || f.domaine === domaine) &&
      (!suiviesSeulement || suivies.includes(f.id)),
  );
}
