import { useQuery } from '@tanstack/react-query';
import { useRef } from 'react';
import { useSearchParams } from 'react-router';
import { AfficherRequete } from '../api/AfficherRequete.tsx';
import { Bouton } from '../composants/Bouton.tsx';
import { BarreFiltres } from '../formations/BarreFiltres.tsx';
import {
  ecrireFiltres,
  type Filtres,
  filtrer,
  lireFiltres,
} from '../formations/filtres.ts';
import { GrilleFormations } from '../formations/GrilleFormations.tsx';
import { requeteFormations } from '../formations/requetes.ts';
import { useSuivies } from '../suivies/contexte.ts';

export function PageCatalogue() {
  const [parametres, setParametres] = useSearchParams();
  const champ = useRef<HTMLInputElement>(null);
  const { suivies } = useSuivies();
  const requete = useQuery(requeteFormations);

  const filtres = lireFiltres(parametres);

  function changer(suivants: Filtres) {
    setParametres(ecrireFiltres(suivants), { replace: true });
  }

  function effacer() {
    setParametres({}, { replace: true });
    champ.current?.focus();
  }

  return (
    <>
      <title>Catalogue | Centre de formation</title>
      <h1 className="titre-page">Catalogue des formations</h1>
      <BarreFiltres filtres={filtres} onChange={changer} champ={champ} />
      <AfficherRequete requete={requete}>
        {(formations) => {
          const visibles = filtrer(formations, filtres, suivies);
          return (
            <>
              <p role="status" className="mb-4">
                Formations affichées : {visibles.length} sur {formations.length}
              </p>
              {visibles.length > 0 ? (
                <GrilleFormations formations={visibles} />
              ) : (
                <div className="carte">
                  <p className="mb-4">
                    Aucune formation ne correspond à ces critères.
                  </p>
                  <Bouton onClick={effacer}>Effacer les filtres</Bouton>
                </div>
              )}
            </>
          );
        }}
      </AfficherRequete>
    </>
  );
}
