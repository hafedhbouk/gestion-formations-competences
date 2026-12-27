import { Link, Navigate, useLocation } from 'react-router';
import { FormulaireCompte } from '../comptes/FormulaireCompte.tsx';
import { useCompte } from '../connexion/useCompte.ts';
import { useRetour } from '../connexion/useRetour.ts';

export function PageNouveauCompte() {
  const compte = useCompte();
  const { state } = useLocation();
  const retour = useRetour();

  if (compte) return <Navigate to={retour ?? '/'} replace />;

  return (
    <div className="mx-auto max-w-md">
      <title>Créer un compte | Centre de formation</title>
      <h1 className="titre-page">Créer un compte</h1>
      <FormulaireCompte />
      <p className="mt-4">
        <Link to="/connexion" state={state}>
          J'ai déjà un compte
        </Link>
      </p>
    </div>
  );
}
