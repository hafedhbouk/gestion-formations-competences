import { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';

function Ecoute({ nettoyer }: { nettoyer: boolean }) {
  useEffect(() => {
    const signaler = () => console.log(`nettoyage ${nettoyer} : reçu`);
    window.addEventListener('annonce', signaler);
    if (nettoyer) return () => window.removeEventListener('annonce', signaler);
    return undefined;
  }, [nettoyer]);
  return null;
}

function Page() {
  const [visible, setVisible] = useState(true);
  return (
    <>
      <button onClick={() => setVisible(!visible)}>Afficher ou retirer</button>
      {visible && (
        <>
          <Ecoute nettoyer />
          <Ecoute nettoyer={false} />
        </>
      )}
    </>
  );
}

createRoot(document.querySelector('#root')!).render(<Page />);
