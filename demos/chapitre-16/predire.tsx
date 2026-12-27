import { useState } from 'react';
import { createRoot } from 'react-dom/client';

function Places() {
  const [places, setPlaces] = useState(10);

  function premier() {
    setPlaces(places - 1);
    setPlaces(places - 1);
    console.log(places);
  }

  function deuxieme() {
    setPlaces(places - 1);
    setPlaces((n) => n - 1);
    setPlaces((n) => n - 1);
    console.log(places);
  }

  function troisieme() {
    setPlaces((n) => n - 1);
    setPlaces(5);
    console.log(places);
  }

  return (
    <>
      <p>Places : {places}</p>
      <button onClick={premier}>Premier</button>
      <button onClick={deuxieme}>Deuxième</button>
      <button onClick={troisieme}>Troisième</button>
    </>
  );
}

createRoot(document.querySelector('#root')!).render(<Places />);
