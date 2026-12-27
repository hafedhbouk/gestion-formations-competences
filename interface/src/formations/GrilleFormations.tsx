import { CarteFormation } from './CarteFormation.tsx';
import type { Formation } from '@centre/contrats/formation';

type Props = {
  formations: Formation[];
};

export function GrilleFormations({ formations }: Props) {
  return (
    <ul
      role="list"
      className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
    >
      {formations.map((formation) => (
        <li key={formation.id} className="@container">
          <CarteFormation formation={formation} />
        </li>
      ))}
    </ul>
  );
}
