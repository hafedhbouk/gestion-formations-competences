import { type ReactNode, useId } from 'react';

type Attributs = {
  id: string;
  className: string;
  'aria-invalid': boolean;
  'aria-describedby': string | undefined;
  'data-invalide': '' | undefined;
};

export type PropsLigne = {
  libelle: string;
  aide?: string | undefined;
  erreurs?: string[] | undefined;
};

type Props = PropsLigne & {
  children: (attributs: Attributs) => ReactNode;
};

export function LigneChamp({ libelle, aide, erreurs, children }: Props) {
  const id = useId();
  const erreur = erreurs?.[0];
  const textes = [aide && `${id}-aide`, erreur && `${id}-erreur`];

  return (
    <div className="mb-4 flex-1 basis-56">
      <label htmlFor={id} className="libelle">
        {libelle}
      </label>
      {children({
        id,
        className: 'champ',
        'aria-invalid': erreur !== undefined,
        'aria-describedby': textes.filter(Boolean).join(' ') || undefined,
        'data-invalide': erreur ? '' : undefined,
      })}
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
