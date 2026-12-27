import { type ComponentProps, useId } from 'react';

type Props = Omit<ComponentProps<'input'>, 'className' | 'id'> & {
  libelle: string;
  aide: string;
  erreur: string;
};

export function Champ({ libelle, aide, erreur, ...attributs }: Props) {
  const id = useId();

  return (
    <>
      <label htmlFor={id} className="libelle">
        {libelle}
      </label>
      <input
        {...attributs}
        id={id}
        className="champ"
        aria-describedby={`${id}-aide ${id}-erreur`}
      />
      <p id={`${id}-aide`} className="aide">
        {aide}
      </p>
      <p id={`${id}-erreur`} className="erreur">
        {erreur}
      </p>
    </>
  );
}
