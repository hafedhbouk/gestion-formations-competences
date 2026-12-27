import type { ComponentProps } from 'react';
import { LigneChamp, type PropsLigne } from './LigneChamp.tsx';

type Props = PropsLigne & Omit<ComponentProps<'textarea'>, 'className' | 'id'>;

export function ZoneTexte({ libelle, aide, erreurs, ...reste }: Props) {
  return (
    <LigneChamp libelle={libelle} aide={aide} erreurs={erreurs}>
      {(attributs) => <textarea {...reste} {...attributs} />}
    </LigneChamp>
  );
}
