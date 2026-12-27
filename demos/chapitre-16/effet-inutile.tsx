import { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';

const TITRES = ['SQL', 'Git', 'React'];

function AvecEffet() {
  const [texte, setTexte] = useState('');
  const [visibles, setVisibles] = useState(TITRES);

  useEffect(() => {
    setVisibles(TITRES.filter((t) => t.includes(texte)));
  }, [texte]);

  console.log(`effet : « ${texte} », ${visibles.length} titres`);
  return <input id="effet" onChange={(e) => setTexte(e.target.value)} />;
}

function SansEffet() {
  const [texte, setTexte] = useState('');
  const visibles = TITRES.filter((t) => t.includes(texte));

  console.log(`calcul : « ${texte} », ${visibles.length} titres`);
  return <input id="calcul" onChange={(e) => setTexte(e.target.value)} />;
}

createRoot(document.querySelector('#root')!).render(
  <>
    <AvecEffet />
    <SansEffet />
  </>,
);
