import type { ComponentProps } from 'react';
import { LigneChamp, type PropsLigne } from './LigneChamp.tsx';

type Props = PropsLigne & Omit<ComponentProps<'select'>, 'className' | 'id'>;

export function Liste({ libelle, aide, erreurs, ...reste }: Props) {
  return (
    <LigneChamp libelle={libelle} aide={aide} erreurs={erreurs}>
      {(attributs) => <select {...reste} {...attributs} />}
    </LigneChamp>
  );
}
