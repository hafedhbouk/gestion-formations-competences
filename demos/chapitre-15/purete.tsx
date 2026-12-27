import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

let numero = 0;

function LigneImpure({ titre }: { titre: string }) {
  numero += 1;
  return (
    <li>
      {numero}. {titre}
    </li>
  );
}

function LignePure({ numero, titre }: { numero: number; titre: string }) {
  return (
    <li>
      {numero}. {titre}
    </li>
  );
}

createRoot(document.querySelector('#root')!).render(
  <StrictMode>
    <ul>
      <LigneImpure titre="SQL" />
      <LigneImpure titre="Git" />
    </ul>
    <ul>
      <LignePure numero={1} titre="SQL" />
      <LignePure numero={2} titre="Git" />
    </ul>
  </StrictMode>,
);
