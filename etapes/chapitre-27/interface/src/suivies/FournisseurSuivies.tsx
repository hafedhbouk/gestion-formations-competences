import { type ReactNode, useEffect, useReducer } from 'react';
import { ContexteSuivies } from './contexte.ts';
import { CLE, ecrire, lire } from './stockage.ts';
import { reduire } from './suivies.ts';

type Props = {
  children: ReactNode;
};

export function FournisseurSuivies({ children }: Props) {
  const [suivies, agir] = useReducer(reduire, undefined, lire);

  useEffect(() => {
    ecrire(suivies);
  }, [suivies]);

  useEffect(() => {
    function recevoir(evenement: StorageEvent) {
      if (evenement.key !== CLE) return;
      agir({ type: 'remplacer', suivies: lire() });
    }
    window.addEventListener('storage', recevoir);
    return () => window.removeEventListener('storage', recevoir);
  }, []);

  const basculer = (formationId: string) =>
    agir({ type: 'basculer', formationId });

  return (
    <ContexteSuivies value={{ suivies, basculer }}>{children}</ContexteSuivies>
  );
}
