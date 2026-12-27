import { Gabarit } from '../composants/Gabarit.tsx';
import { GrilleFormations } from '../formations/GrilleFormations.tsx';
import type { Formation } from '../formations/formation.ts';

type Props = {
  formations: Formation[];
};

export function PageCatalogue({ formations }: Props) {
  return (
    <Gabarit adresseActive="/catalogue">
      <h1 className="titre-page">Catalogue des formations</h1>
      <p className="mb-4">
        Nombre de formations prévues en 2027 : {formations.length}
      </p>
      <GrilleFormations formations={formations} />
    </Gabarit>
  );
}
