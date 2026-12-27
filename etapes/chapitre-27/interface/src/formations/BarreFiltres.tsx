import { type RefObject, useId } from 'react';
import type { Filtres } from './filtres.ts';
import { estDomaine, LIBELLES } from './formation.ts';

type Props = {
  filtres: Filtres;
  onChange: (filtres: Filtres) => void;
  champ: RefObject<HTMLInputElement | null>;
};

export function BarreFiltres({ filtres, onChange, champ }: Props) {
  const id = useId();

  return (
    <search className="mb-4 flex flex-wrap items-end gap-4">
      <div>
        <label htmlFor={`${id}-texte`} className="libelle">
          Rechercher un titre
        </label>
        <input
          ref={champ}
          id={`${id}-texte`}
          type="search"
          className="champ"
          value={filtres.texte}
          onChange={(e) => onChange({ ...filtres, texte: e.target.value })}
        />
      </div>
      <div>
        <label htmlFor={`${id}-domaine`} className="libelle">
          Domaine
        </label>
        <select
          id={`${id}-domaine`}
          className="champ"
          value={filtres.domaine}
          onChange={({ target: { value } }) =>
            onChange({
              ...filtres,
              domaine: estDomaine(value) ? value : 'tous',
            })
          }
        >
          <option value="tous">Tous</option>
          {Object.entries(LIBELLES).map(([domaine, libelle]) => (
            <option key={domaine} value={domaine}>
              {libelle}
            </option>
          ))}
        </select>
      </div>
      <label className="flex items-center gap-2 py-2">
        <input
          type="checkbox"
          className="size-6 accent-principale"
          checked={filtres.suiviesSeulement}
          onChange={(e) =>
            onChange({ ...filtres, suiviesSeulement: e.target.checked })
          }
        />
        Suivies seulement
      </label>
    </search>
  );
}
