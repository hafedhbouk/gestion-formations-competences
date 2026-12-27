import { useState } from 'react';
import { createRoot } from 'react-dom/client';

function Compteur() {
  const [places, setPlaces] = useState(10);

  function reserverTrois() {
    setPlaces(places - 1);
    setPlaces(places - 1);
    setPlaces(places - 1);
    console.log(`Dans la fonction : ${places}`);
  }

  function reserverTroisVraiment() {
    setPlaces((n) => n - 1);
    setPlaces((n) => n - 1);
    setPlaces((n) => n - 1);
  }

  return (
    <>
      <p>Places : {places}</p>
      <button onClick={reserverTrois}>Valeur lue</button>
      <button onClick={reserverTroisVraiment}>Fonction</button>
    </>
  );
}

createRoot(document.querySelector('#root')!).render(<Compteur />);
