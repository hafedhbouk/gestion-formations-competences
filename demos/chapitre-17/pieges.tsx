import { type SubmitEvent, useState } from 'react';
import { createRoot } from 'react-dom/client';

function SansFlushSync() {
  const [erreur, setErreur] = useState(false);

  function soumettre(evenement: SubmitEvent<HTMLFormElement>) {
    evenement.preventDefault();
    setErreur(true);
    const champ = evenement.currentTarget.querySelector<HTMLElement>(
      '[aria-invalid="true"]',
    );
    champ?.focus();
  }

  return (
    <form onSubmit={soumettre}>
      <input name="nom" aria-label="Nom" aria-invalid={erreur} />
      <button>Vérifier</button>
    </form>
  );
}

function BoutonDesactive() {
  const [enCours, setEnCours] = useState(false);
  return (
    <button disabled={enCours} onClick={() => setEnCours(true)}>
      Désactiver
    </button>
  );
}

function ChangementDeCategorie() {
  const [texte, setTexte] = useState<string>();
  return (
    <input
      aria-label="Texte"
      value={texte}
      onChange={(e) => setTexte(e.target.value)}
    />
  );
}

createRoot(document.querySelector('#root')!).render(
  <>
    <SansFlushSync />
    <BoutonDesactive />
    <ChangementDeCategorie />
  </>,
);
