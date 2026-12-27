import { useActionState } from 'react';
import { createRoot } from 'react-dom/client';

async function envoyer(_: string, donnees: FormData): Promise<string> {
  await new Promise((suite) => setTimeout(suite, 200));
  const courriel = String(donnees.get('courriel'));
  return courriel.includes('@') ? 'Merci.' : 'Adresse incorrecte.';
}

function Formulaire() {
  const [message, action, enCours] = useActionState(envoyer, '');

  return (
    <form action={action}>
      <label>
        Prénom <input name="prenom" />
      </label>
      <label>
        Adresse électronique <input name="courriel" />
      </label>
      <button disabled={enCours}>Envoyer</button>
      <p role="status">{message}</p>
    </form>
  );
}

createRoot(document.querySelector('#root')!).render(<Formulaire />);
