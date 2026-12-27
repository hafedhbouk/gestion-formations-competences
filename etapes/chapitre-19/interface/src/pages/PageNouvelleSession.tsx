import { Link } from 'react-router';
import { useFormationId } from '../formations/useFormationId.ts';
import { aujourdHui } from '../sessions/dates.ts';
import { FormulaireSession } from '../sessions/FormulaireSession.tsx';
import { useOuvrirSession } from '../sessions/requetes.ts';

export function PageNouvelleSession() {
  const formationId = useFormationId();
  const ouverture = useOuvrirSession(formationId);

  return (
    <div className="mx-auto max-w-3xl">
      <title>Ouvrir une session | Centre de formation</title>
      <h1 className="titre-page">Ouvrir une session</h1>
      <p className="mb-4">
        <Link to={`/formations/${formationId}`}>Revoir la formation</Link>
      </p>
      <FormulaireSession
        aujourdHui={aujourdHui}
        envoyer={ouverture.mutateAsync}
      />
    </div>
  );
}
