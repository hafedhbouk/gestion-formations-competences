import { useId } from 'react';
import { formaterJour } from '../sessions/dates.ts';
import type { SessionProposee } from '@centre/contrats/session';

type Props = {
  sessions: SessionProposee[];
  choisie?: string | undefined;
  erreurs?: string[] | undefined;
};

export function ChoixSession({ sessions, choisie, erreurs }: Props) {
  const id = useId();
  const erreur = erreurs?.[0];

  return (
    <fieldset className="carte mb-8">
      <legend className="px-2 font-bold">Session souhaitée</legend>
      {sessions.map(({ id: sessionId, debut, placesRestantes }) => (
        <label key={sessionId} className="mb-2 block">
          <input
            type="radio"
            name="sessionId"
            value={sessionId}
            defaultChecked={sessionId === choisie}
            data-invalide={erreur ? '' : undefined}
            aria-describedby={erreur ? id : undefined}
            className="me-1 size-6 align-middle"
          />{' '}
          {formaterJour(debut)},{' '}
          {placesRestantes > 0
            ? `places restantes : ${placesRestantes}`
            : "complète : rejoindre la liste d'attente"}
        </label>
      ))}
      {erreur && (
        <p id={id} className="erreur">
          {erreur}
        </p>
      )}
    </fieldset>
  );
}
