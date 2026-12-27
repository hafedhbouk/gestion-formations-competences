import { type ComponentProps, useId } from 'react';

type Props = Omit<ComponentProps<'textarea'>, 'className' | 'id'> & {
  libelle: string;
  erreurs?: string[] | undefined;
};

export function ZoneTexte({ libelle, erreurs, ...attributs }: Props) {
  const id = useId();
  const erreur = erreurs?.[0];

  return (
    <div className="mb-4">
      <label htmlFor={id} className="libelle">
        {libelle}
      </label>
      <textarea
        {...attributs}
        id={id}
        className="champ"
        aria-invalid={erreur !== undefined}
        data-invalide={erreur ? '' : undefined}
        aria-describedby={erreur && `${id}-erreur`}
      />
      {erreur && (
        <p id={`${id}-erreur`} className="erreur">
          {erreur}
        </p>
      )}
    </div>
  );
}
