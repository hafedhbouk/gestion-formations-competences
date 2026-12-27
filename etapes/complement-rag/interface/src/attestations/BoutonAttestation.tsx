import { useNavigate } from 'react-router';
import { expliquerErreur } from '../api/erreurs.ts';
import { Bouton } from '../composants/Bouton.tsx';
import { useObtenir } from './requetes.ts';

type Props = { sessionId: string; titre: string };

export function BoutonAttestation({ sessionId, titre }: Props) {
  const obtention = useObtenir();
  const naviguer = useNavigate();

  function obtenir() {
    if (obtention.isPending) return;
    obtention.mutate(sessionId, {
      onSuccess: ({ code }) => naviguer(`/attestations/${code}`),
    });
  }

  return (
    <div>
      <Bouton
        variante="secondaire"
        aria-disabled={obtention.isPending}
        onClick={obtenir}
      >
        Obtenir mon attestation
        <span className="sr-only"> pour {titre}</span>
      </Bouton>
      <p role="alert" className="erreur">
        {obtention.error && expliquerErreur(obtention.error)}
      </p>
    </div>
  );
}
