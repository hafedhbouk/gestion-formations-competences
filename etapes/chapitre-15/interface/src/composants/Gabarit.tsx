import type { ReactNode } from 'react';
import { EnTete } from './EnTete.tsx';

type Props = {
  adresseActive?: string;
  children: ReactNode;
};

export function Gabarit({ adresseActive, children }: Props) {
  return (
    <div className="grid min-h-svh grid-cols-1 grid-rows-[auto_1fr_auto]">
      <a
        href="#contenu"
        className="absolute top-0 left-0 -translate-y-full bg-surface px-4 py-2
          focus:translate-y-0 focus:-outline-offset-4
          motion-safe:transition-transform"
      >
        Aller au contenu
      </a>
      <EnTete adresseActive={adresseActive} />
      <main id="contenu" className="mx-auto w-full max-w-7xl px-4 py-8">
        {children}
      </main>
      <footer
        className="border-t border-bordure p-4 text-center
        text-texte-doux"
      >
        <p>Application pédagogique, données fictives.</p>
      </footer>
    </div>
  );
}
