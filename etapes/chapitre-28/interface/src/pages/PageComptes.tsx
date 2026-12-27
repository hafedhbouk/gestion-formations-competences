import { useInfiniteQuery } from '@tanstack/react-query';
import { AfficherRequete } from '../api/AfficherRequete.tsx';
import { Bouton } from '../composants/Bouton.tsx';
import { LigneCompte } from '../comptes/LigneCompte.tsx';
import { requeteComptes } from '../comptes/requetes.ts';
import { useCompte } from '../connexion/useCompte.ts';

export function PageComptes() {
  const moi = useCompte();
  const comptes = useInfiniteQuery(requeteComptes);
  const { hasNextPage, isFetchingNextPage, fetchNextPage } = comptes;

  return (
    <div className="mx-auto max-w-4xl">
      <title>Comptes | Centre de formation</title>
      <h1 className="titre-page">Comptes et rôles</h1>
      <AfficherRequete requete={comptes}>
        {({ pages }) => (
          <div className="mb-4 overflow-x-auto">
            <table className="tableau">
              <caption>Comptes, par adresse électronique</caption>
              <thead>
                <tr>
                  <th scope="col">Nom</th>
                  <th scope="col">Adresse</th>
                  <th scope="col">Rôle</th>
                </tr>
              </thead>
              <tbody>
                {pages.flat().map((compte) => (
                  <LigneCompte
                    key={compte.id}
                    compte={compte}
                    estMoi={compte.id === moi?.id}
                  />
                ))}
              </tbody>
            </table>
          </div>
        )}
      </AfficherRequete>
      {hasNextPage && (
        <Bouton
          aria-disabled={isFetchingNextPage}
          onClick={() => isFetchingNextPage || void fetchNextPage()}
        >
          Afficher la suite
        </Bouton>
      )}
    </div>
  );
}
