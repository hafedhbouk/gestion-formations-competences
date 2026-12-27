import { createRoot } from 'react-dom/client';
import { BrowserRouter, useSearchParams } from 'react-router';

function Recherche() {
  const [parametres, setParametres] = useSearchParams();
  const changer = (q: string) => setParametres({ q }, { replace: true });

  return (
    <input
      aria-label="Recherche"
      value={parametres.get('q') ?? ''}
      onChange={(e) => changer(e.target.value)}
    />
  );
}

// Ajoutez #direct à l'adresse, puis rechargez, pour comparer.
const transitions = location.hash === '#direct' ? false : undefined;

createRoot(document.querySelector('#root')!).render(
  <BrowserRouter useTransitions={transitions}>
    <Recherche />
  </BrowserRouter>,
);
