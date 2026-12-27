import type { ReactNode } from 'react';

type Props = {
  adresse: string;
  actif: boolean;
  children: ReactNode;
};

export function LienNavigation({ adresse, actif, children }: Props) {
  return (
    <li>
      <a
        href={adresse}
        aria-current={actif ? 'page' : undefined}
        className="inline-block py-1 text-sur-entete outline-current
          aria-[current=page]:font-bold"
      >
        {children}
      </a>
    </li>
  );
}
