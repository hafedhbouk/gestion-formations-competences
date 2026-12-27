import { type SubmitEvent, useState } from 'react';
import { flushSync } from 'react-dom';
import * as z from 'zod';

export type Reponse = { ok: boolean; message: string };

export type Envoi =
  | { etape: 'saisie' }
  | { etape: 'envoi' }
  | { etape: 'succes'; message: string }
  | { etape: 'echec'; message: string };

type Erreurs<S extends z.ZodType> = z.core.$ZodFlattenedError<
  z.output<S>
>['fieldErrors'];

export function useFormulaire<S extends z.ZodType>(
  schema: S,
  envoyer: (valeurs: z.output<S>) => Promise<Reponse>,
) {
  const [erreurs, setErreurs] = useState<Erreurs<S>>({});
  const [envoi, setEnvoi] = useState<Envoi>({ etape: 'saisie' });

  async function soumettre(evenement: SubmitEvent<HTMLFormElement>) {
    evenement.preventDefault();
    if (envoi.etape === 'envoi') return;

    const formulaire = evenement.currentTarget;
    const saisie = Object.fromEntries(new FormData(formulaire));
    const resultat = schema.safeParse(saisie);

    if (!resultat.success) {
      const { fieldErrors } = z.flattenError(resultat.error);
      flushSync(() => {
        setErreurs(fieldErrors);
        setEnvoi({ etape: 'saisie' });
      });
      formulaire
        .querySelector<HTMLElement>('[data-invalide]:not(:disabled)')
        ?.focus();
      return;
    }

    setErreurs({});
    setEnvoi({ etape: 'envoi' });
    try {
      const { ok, message } = await envoyer(resultat.data);
      setEnvoi({ etape: ok ? 'succes' : 'echec', message });
    } catch {
      const message = 'L’envoi a échoué. Vos réponses sont conservées.';
      setEnvoi({ etape: 'echec', message });
    }
  }

  return { erreurs, envoi, soumettre };
}
