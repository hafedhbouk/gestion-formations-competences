import type { ComponentProps } from 'react';
import { LigneChamp, type PropsLigne } from './LigneChamp.tsx';

type Props = PropsLigne & Omit<ComponentProps<'input'>, 'className' | 'id'>;

export function Champ({ libelle, aide, erreurs, ...reste }: Props) {
  return (
    <LigneChamp libelle={libelle} aide={aide} erreurs={erreurs}>
      {(attributs) => <input {...reste} {...attributs} />}
    </LigneChamp>
  );
}
