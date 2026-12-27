import { useState } from 'react';
import { createRoot } from 'react-dom/client';

function Suivies() {
  const [suivies, setSuivies] = useState(['f1']);

  function ajouterMal() {
    suivies.push('f2');
    setSuivies(suivies);
  }

  return (
    <>
      <p>Suivies : {suivies.length}</p>
      <button onClick={ajouterMal}>push</button>
      <button onClick={() => setSuivies([...suivies, 'f3'])}>copie</button>
    </>
  );
}

createRoot(document.querySelector('#root')!).render(<Suivies />);
