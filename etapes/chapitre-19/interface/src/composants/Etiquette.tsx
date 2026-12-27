import type { ReactNode } from 'react';

type Ton = 'neutre' | 'ouverte' | 'complete';

const CLASSES: Record<Ton, string> = {
  neutre: 'etiquette',
  ouverte: 'etiquette etiquette-ouverte',
  complete: 'etiquette etiquette-complete',
};

type Props = {
  ton?: Ton;
  children: ReactNode;
};

export function Etiquette({ ton = 'neutre', children }: Props) {
  return <span className={CLASSES[ton]}>{children}</span>;
}
