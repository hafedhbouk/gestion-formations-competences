import { useState } from 'react';
import { createRoot } from 'react-dom/client';

function Question({ formation }: { formation: string }) {
  const [texte, setTexte] = useState('');

  return (
    <label>
      Votre question sur {formation}{' '}
      <input value={texte} onChange={(e) => setTexte(e.target.value)} />
    </label>
  );
}

function Page() {
  const [formation, setFormation] = useState('SQL');

  return (
    <>
      <button onClick={() => setFormation('Git')}>Passer à Git</button>
      <p id="sans">
        <Question formation={formation} />
      </p>
      <p id="avec">
        <Question key={formation} formation={formation} />
      </p>
    </>
  );
}

createRoot(document.querySelector('#root')!).render(<Page />);
