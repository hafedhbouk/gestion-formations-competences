const MOTS_VIDES = new Set(['avec', 'dans', 'pour', 'sans', 'leur', 'leurs']);

export const normaliser = (texte: string): string =>
  texte.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();

// Cinq lettres suffisent à rapprocher « fusionner » et « fusion ».
const racines = (texte: string): Set<string> =>
  new Set(
    (normaliser(texte).match(/[a-z]{4,}/g) ?? [])
      .filter((mot) => !MOTS_VIDES.has(mot))
      .map((mot) => mot.slice(0, 5)),
  );

// Les libellés qui partagent un mot avec le texte, les plus proches d'abord.
export function rapprocher(texte: string, libelles: string[]): string[] {
  const cherchees = racines(texte);
  return libelles
    .map((libelle) => ({
      libelle,
      communs: [...racines(libelle)].filter((r) => cherchees.has(r)).length,
    }))
    .filter(({ communs }) => communs > 0)
    .toSorted((a, b) => b.communs - a.communs)
    .map(({ libelle }) => libelle);
}
