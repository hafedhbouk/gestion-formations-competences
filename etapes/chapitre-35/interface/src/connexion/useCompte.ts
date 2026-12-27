import { useSyncExternalStore } from 'react';
import { lireAcces, suivreAcces } from '../api/acces.ts';

// undefined tant que l'API n'a pas dit qui est là, puis null ou un compte.
export function useCompte() {
  const acces = useSyncExternalStore(suivreAcces, lireAcces);
  return acces && acces.compte;
}
