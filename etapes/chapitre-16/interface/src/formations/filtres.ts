import type { Domaine, Formation } from './formation.ts';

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
