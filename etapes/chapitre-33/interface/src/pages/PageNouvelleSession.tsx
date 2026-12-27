import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router';
import { AfficherRequete } from '../api/AfficherRequete.tsx';
import { requeteFormateurs } from '../comptes/requetes.ts';
import { useFormationId } from '../formations/useFormationId.ts';
import { aujourdHui } from '../sessions/dates.ts';
import { FormulaireSession } from '../sessions/FormulaireSession.tsx';
import { useOuvrirSession } from '../sessions/requetes.ts';

export function PageNouvelleSession() {
  const formationId = useFormationId();
  const formateurs = useQuery(requeteFormateurs);
  const ouverture = useOuvrirSession(formationId);

  return (
    <div className="mx-auto max-w-3xl">
      <title>Ouvrir une session | Centre de formation</title>
      <h1 className="titre-page">Ouvrir une session</h1>
      <p className="mb-4">
        <Link to={`/formations/${formationId}`}>Revoir la formation</Link>
      </p>
      <AfficherRequete requete={formateurs}>
        {(liste) => (
          <FormulaireSession
            aujourdHui={aujourdHui}
            formateurs={liste}
            envoyer={ouverture.mutateAsync}
          />
        )}
      </AfficherRequete>
    </div>
  );
}
