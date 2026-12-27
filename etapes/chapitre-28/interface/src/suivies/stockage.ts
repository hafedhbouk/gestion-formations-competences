import type { Suivies } from './suivies.ts';

export const CLE = 'formations-suivies';

export function lire(): Suivies {
  try {
    const valeur: unknown = JSON.parse(localStorage.getItem(CLE) ?? '[]');
    return Array.isArray(valeur)
      ? valeur.filter((id) => typeof id === 'string')
      : [];
  } catch {
    return [];
  }
}

export function ecrire(suivies: Suivies): void {
  try {
    localStorage.setItem(CLE, JSON.stringify(suivies));
  } catch {
    // Stockage refusé ou plein : la liste reste valable pour cette visite.
  }
}
