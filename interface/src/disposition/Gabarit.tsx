import { useEffect, useRef } from 'react';
import { Link, Outlet, useLocation, useNavigationType } from 'react-router';
import { EnTete } from './EnTete.tsx';
import { FiletErreur } from './FiletErreur.tsx';

export function Gabarit() {
  const { pathname } = useLocation();
  const type = useNavigationType();
  const contenu = useRef<HTMLElement>(null);
  const precedente = useRef(pathname);

  useEffect(() => {
    if (precedente.current === pathname) return;
    precedente.current = pathname;
    contenu.current?.focus({ preventScroll: true });
    if (type !== 'POP') window.scrollTo(0, 0);
  }, [pathname, type]);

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
      <EnTete />
      <main
        ref={contenu}
        id="contenu"
        tabIndex={-1}
        className="mx-auto w-full max-w-7xl px-4 py-8 outline-none"
      >
        <FiletErreur key={pathname}>
          <Outlet />
        </FiletErreur>
      </main>
      <footer
        className="border-t border-bordure p-4 text-center
        text-texte-doux print:hidden"
      >
        <p>
          Application pédagogique, données fictives.{' '}
          <Link to="/verifier">Vérifier une attestation</Link>
        </p>
      </footer>
    </div>
  );
}
