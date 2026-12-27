import { createContext, useContext } from 'react';
import type { Suivies } from './suivies.ts';

type Contexte = {
  suivies: Suivies;
  basculer: (formationId: string) => void;
};

export const ContexteSuivies = createContext<Contexte | null>(null);

export function useSuivies(): Contexte {
  const contexte = useContext(ContexteSuivies);
  if (contexte === null) {
    throw new Error('useSuivies demande un FournisseurSuivies');
  }
  return contexte;
}
