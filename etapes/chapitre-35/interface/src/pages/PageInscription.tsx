import { useQuery } from '@tanstack/react-query';
import { Link, useSearchParams } from 'react-router';
import { AfficherRequete } from '../api/AfficherRequete.tsx';
import { useCompte } from '../connexion/useCompte.ts';
import { useFormationId } from '../formations/useFormationId.ts';
import { FormulaireInscription } from '../inscriptions/FormulaireInscription.tsx';
import { useInscrire } from '../inscriptions/requetes.ts';
import { aujourdHui } from '../sessions/dates.ts';
import { requeteSessions } from '../sessions/requetes.ts';

export function PageInscription() {
  const formationId = useFormationId();
  const compte = useCompte();
  const [parametres] = useSearchParams();
  const sessions = useQuery(requeteSessions(formationId));
  const inscription = useInscrire();

  return (
    <div className="mx-auto max-w-3xl">
      <title>S'inscrire | Centre de formation</title>
      <h1 className="titre-page">S'inscrire</h1>
      <p className="mb-4">Votre demande sera faite au nom de {compte?.nom}.</p>
      <p className="mb-4">
        <Link to={`/formations/${formationId}`}>Revoir la formation</Link>
      </p>
      <AfficherRequete requete={sessions}>
        {(liste) => (
          <FormulaireInscription
            sessions={liste.filter(({ debut }) => aujourdHui() < debut)}
            sessionChoisie={parametres.get('session') ?? undefined}
            envoyer={({ sessionId }) =>
              inscription.mutateAsync({
                sessionId,
                complete: liste.some(
                  (s) => s.id === sessionId && s.placesRestantes === 0,
                ),
              })
            }
          />
        )}
      </AfficherRequete>
    </div>
  );
}
