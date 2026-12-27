import { type SubmitEvent, useState } from 'react';
import { flushSync } from 'react-dom';
import * as z from 'zod';
import { ErreurHttp, expliquerErreur } from '../api/erreurs.ts';

export type Envoi =
  | { etape: 'saisie' }
  | { etape: 'envoi' }
  | { etape: 'succes'; message: string }
  | { etape: 'echec'; message: string };

type Erreurs<S extends z.ZodType> = z.core.$ZodFlattenedError<
  z.output<S>
>['fieldErrors'];

// Le serveur nomme les champs qu'il refuse, comme le fait Zod ici.
function trierDetails(erreur: unknown): Record<string, string[]> {
  const details = erreur instanceof ErreurHttp && erreur.corps?.details;
  const parChamp: Record<string, string[]> = {};
  for (const { champ, message } of details || []) {
    (parChamp[champ] ??= []).push(message);
  }
  return parChamp;
}

export function useFormulaire<S extends z.ZodType>(
  schema: S,
  envoyer: (valeurs: z.output<S>) => Promise<string>,
) {
  const [erreurs, setErreurs] = useState<Erreurs<S>>({});
  const [envoi, setEnvoi] = useState<Envoi>({ etape: 'saisie' });

  function montrer(formulaire: HTMLFormElement, e: Erreurs<S>, suite: Envoi) {
    flushSync(() => {
      setErreurs(e);
      setEnvoi(suite);
    });
    formulaire
      .querySelector<HTMLElement>('[data-invalide]:not(:disabled)')
      ?.focus();
  }

  async function soumettre(evenement: SubmitEvent<HTMLFormElement>) {
    evenement.preventDefault();
    if (envoi.etape === 'envoi') return;

    const formulaire = evenement.currentTarget;
    const saisie = Object.fromEntries(new FormData(formulaire));
    const resultat = schema.safeParse(saisie);

    if (!resultat.success) {
      const { fieldErrors } = z.flattenError(resultat.error);
      montrer(formulaire, fieldErrors, { etape: 'saisie' });
      return;
    }

    setErreurs({});
    setEnvoi({ etape: 'envoi' });
    try {
      const message = await envoyer(resultat.data);
      setEnvoi({ etape: 'succes', message });
    } catch (erreur) {
      const cause = expliquerErreur(erreur);
      const message = `${cause} Vos réponses sont conservées.`;
      const details = trierDetails(erreur) as Erreurs<S>;
      montrer(formulaire, details, { etape: 'echec', message });
    }
  }

  return { erreurs, envoi, soumettre };
}
