import type { UseQueryResult } from '@tanstack/react-query';
import { type ReactNode, useRef } from 'react';
import { Bouton } from '../composants/Bouton.tsx';
import { expliquerErreur, meriteUnNouvelEssai } from './erreurs.ts';

type Props<T> = {
  requete: UseQueryResult<T>;
  children: (donnees: T) => ReactNode;
};

export function AfficherRequete<T>({ requete, children }: Props<T>) {
  const zone = useRef<HTMLDivElement>(null);
  const { data, error, isPaused, refetch } = requete;

  function reessayer() {
    zone.current?.focus();
    void refetch();
  }

  return (
    <div ref={zone} tabIndex={-1} className="mb-8">
      {error && (
        <div className="carte mb-4 grid justify-items-start gap-4">
          <p role="alert">{expliquerErreur(error)}</p>
          {meriteUnNouvelEssai(error) && (
            <Bouton onClick={reessayer}>Réessayer</Bouton>
          )}
        </div>
      )}
      {!error && data === undefined && (
        <p role="status">
          {isPaused ? 'Vous êtes hors connexion.' : 'Chargement…'}
        </p>
      )}
      {data !== undefined && children(data)}
    </div>
  );
}
