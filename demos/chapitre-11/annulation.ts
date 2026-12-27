import type { Inscription } from '../../etapes/chapitre-11/catalogue/src/modele.ts';

export function decrire(inscription: Inscription): string {
  return `Annulée le ${inscription.annuleeLe}`;
}
