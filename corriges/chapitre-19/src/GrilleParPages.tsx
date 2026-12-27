import { useEffect, useRef, useState } from 'react';
import { Bouton } from '../../../etapes/chapitre-19/interface/src/composants/Bouton.tsx';
import { CarteFormation } from '../../../etapes/chapitre-19/interface/src/formations/CarteFormation.tsx';
import type { Formation } from '../../../etapes/chapitre-19/interface/src/formations/formation.ts';

const PAGE = 24;

type Props = { formations: Formation[] };

// Le parent donne une clé liée aux filtres, pour revenir à la première page.
export function GrilleParPages({ formations }: Props) {
  const [nombre, setNombre] = useState(PAGE);
  const premiere = useRef<HTMLLIElement>(null);
  const affichees = formations.slice(0, nombre);

  useEffect(() => {
    if (nombre > PAGE) premiere.current?.focus();
  }, [nombre]);

  return (
    <>
      <ul role="list" className="mb-4 grid gap-4 sm:grid-cols-2">
        {affichees.map((formation, index) => (
          <li
            key={formation.id}
            ref={index === nombre - PAGE ? premiere : undefined}
            tabIndex={-1}
          >
            <CarteFormation formation={formation} />
          </li>
        ))}
      </ul>
      {formations.length > nombre && (
        <Bouton onClick={() => setNombre(nombre + PAGE)}>
          Afficher plus de formations
        </Bouton>
      )}
    </>
  );
}
