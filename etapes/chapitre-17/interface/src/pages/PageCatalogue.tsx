import { useRef, useState } from 'react';
import { Bouton } from '../composants/Bouton.tsx';
import { Gabarit } from '../composants/Gabarit.tsx';
import { BarreFiltres } from '../formations/BarreFiltres.tsx';
import { filtrer, SANS_FILTRE } from '../formations/filtres.ts';
import type { Formation } from '../formations/formation.ts';
import { GrilleFormations } from '../formations/GrilleFormations.tsx';
import { useSuivies } from '../suivies/contexte.ts';

type Props = {
  formations: Formation[];
};

export function PageCatalogue({ formations }: Props) {
  const [filtres, setFiltres] = useState(SANS_FILTRE);
  const champ = useRef<HTMLInputElement>(null);
  const { suivies } = useSuivies();

  const visibles = filtrer(formations, filtres, suivies);

  function effacer() {
    setFiltres(SANS_FILTRE);
    champ.current?.focus();
  }

  return (
    <Gabarit adresseActive="/catalogue">
      <h1 className="titre-page">Catalogue des formations</h1>
      <BarreFiltres filtres={filtres} onChange={setFiltres} champ={champ} />
      <p role="status" className="mb-4">
        Formations affichées : {visibles.length} sur {formations.length}
      </p>
      {visibles.length > 0 ? (
        <GrilleFormations formations={visibles} />
      ) : (
        <div className="carte">
          <p className="mb-4">Aucune formation ne correspond à ces critères.</p>
          <Bouton onClick={effacer}>Effacer les filtres</Bouton>
        </div>
      )}
    </Gabarit>
  );
}
