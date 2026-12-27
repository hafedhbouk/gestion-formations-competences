import {
  changerAcces,
  lireAcces,
  renouveler,
  suivreAcces,
} from '../../src/api/acces.ts';

// Exercice 3. Un simple indice, sans secret : la preuve reste le cookie.
const CLE = 'deja-connecte';

suivreAcces(() => {
  if (lireAcces()) localStorage.setItem(CLE, 'oui');
  else localStorage.removeItem(CLE);
});

export async function reprendre(): Promise<void> {
  if (!localStorage.getItem(CLE)) return changerAcces(null);
  try {
    await renouveler();
  } catch {
    // Une panne ne dit rien de la personne : l'indice est gardé.
    changerAcces(null);
    localStorage.setItem(CLE, 'oui');
  }
}
