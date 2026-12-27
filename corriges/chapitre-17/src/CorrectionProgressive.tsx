import { type FocusEvent, type SubmitEvent, useState } from 'react';
import * as z from 'zod';

const schema = z.object({
  nom: z.string().trim().min(1, 'Indiquez votre nom.'),
  courriel: z.string().trim().pipe(z.email('Adresse incorrecte.')),
});

type Erreurs = Record<string, string[] | undefined>;

function chercherErreurs(formulaire: HTMLFormElement): Erreurs {
  const saisie = Object.fromEntries(new FormData(formulaire));
  const { error } = schema.safeParse(saisie);
  return error ? z.flattenError(error).fieldErrors : {};
}

export function CorrectionProgressive() {
  const [erreurs, setErreurs] = useState<Erreurs>({});

  function soumettre(evenement: SubmitEvent<HTMLFormElement>) {
    evenement.preventDefault();
    setErreurs(chercherErreurs(evenement.currentTarget));
  }

  // On revérifie seulement un champ déjà signalé, quand on le quitte.
  function quitter(evenement: FocusEvent<HTMLFormElement>) {
    const { name } = evenement.target as unknown as HTMLInputElement;
    if (!erreurs[name]) return;
    const actuelles = chercherErreurs(evenement.currentTarget);
    setErreurs({ ...erreurs, [name]: actuelles[name] });
  }

  return (
    <form noValidate onSubmit={soumettre} onBlur={quitter}>
      {['nom', 'courriel'].map((name) => (
        <div key={name}>
          <label htmlFor={name}>{name}</label>
          <input
            id={name}
            name={name}
            aria-invalid={erreurs[name] !== undefined}
            aria-describedby={erreurs[name] && `${name}-erreur`}
          />
          {erreurs[name] && <p id={`${name}-erreur`}>{erreurs[name][0]}</p>}
        </div>
      ))}
      <button>Envoyer</button>
    </form>
  );
}
