import { type ComponentProps, useId } from 'react';

type Props = Omit<ComponentProps<'input'>, 'className' | 'id'> & {
  libelle: string;
  aide?: string;
  erreurs?: string[] | undefined;
};

export function Champ({ libelle, aide, erreurs, ...attributs }: Props) {
  const id = useId();
  const erreur = erreurs?.[0];
  const textes = [aide && `${id}-aide`, erreur && `${id}-erreur`];

  return (
    <div className="mb-4 flex-1 basis-56">
      <label htmlFor={id} className="libelle">
        {libelle}
      </label>
      <input
        {...attributs}
        id={id}
        className="champ"
        aria-invalid={erreur !== undefined}
        data-invalide={erreur ? '' : undefined}
        aria-describedby={textes.filter(Boolean).join(' ') || undefined}
      />
      {aide && (
        <p id={`${id}-aide`} className="aide">
          {aide}
        </p>
      )}
      {erreur && (
        <p id={`${id}-erreur`} className="erreur">
          {erreur}
        </p>
      )}
    </div>
  );
}
