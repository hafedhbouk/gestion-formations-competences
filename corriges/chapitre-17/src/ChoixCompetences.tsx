import { type SubmitEvent, useId, useState } from 'react';
import * as z from 'zod';

const COMPETENCES = [
  { id: 'c1', libelle: 'Écrire une requête' },
  { id: 'c2', libelle: 'Joindre des tables' },
  { id: 'c3', libelle: 'Lire un plan' },
];

export const schemaCompetences = z.object({
  competences: z
    .array(z.enum(COMPETENCES.map(({ id }) => id)))
    .min(1, 'Choisissez au moins une compétence.')
    .max(2, 'Choisissez deux compétences au plus.'),
});

type Props = { enregistrer: (competences: string[]) => void };

export function ChoixCompetences({ enregistrer }: Props) {
  const id = useId();
  const [erreur, setErreur] = useState<string>();

  function soumettre(evenement: SubmitEvent<HTMLFormElement>) {
    evenement.preventDefault();
    const donnees = new FormData(evenement.currentTarget);
    // `getAll` garde toutes les cases ; `Object.fromEntries`, la dernière.
    const resultat = schemaCompetences.safeParse({
      competences: donnees.getAll('competences'),
    });
    setErreur(resultat.error?.issues[0]?.message);
    if (resultat.success) enregistrer(resultat.data.competences);
  }

  return (
    <form noValidate onSubmit={soumettre}>
      <fieldset aria-describedby={erreur && id}>
        <legend>Compétences visées</legend>
        {COMPETENCES.map((competence) => (
          <label key={competence.id}>
            <input type="checkbox" name="competences" value={competence.id} />{' '}
            {competence.libelle}
          </label>
        ))}
      </fieldset>
      <p id={id} role="alert">
        {erreur}
      </p>
      <button>Enregistrer</button>
    </form>
  );
}
