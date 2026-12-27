import { useState } from 'react';
import { createRoot } from 'react-dom/client';

function Liste({ titres }: { titres: string[] }) {
  return (
    <p id="zero">{titres.length && <strong>{titres.join(', ')}</strong>}</p>
  );
}

function Boucle() {
  const [n, setN] = useState(0);
  // @ts-expect-error setN est appelée pendant l'affichage
  return <button onClick={setN(n + 1)}>{n}</button>;
}

createRoot(document.querySelector('#root')!).render(<Liste titres={[]} />);

const zone = document.createElement('div');
document.body.append(zone);
createRoot(zone).render(<Boucle />);
