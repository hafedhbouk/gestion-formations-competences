import { Link, Navigate, useLocation } from 'react-router';
import { FormulaireConnexion } from '../connexion/FormulaireConnexion.tsx';
import { useCompte } from '../connexion/useCompte.ts';
import { useRetour } from '../connexion/useRetour.ts';

export function PageConnexion() {
  const compte = useCompte();
  const { state } = useLocation();
  const retour = useRetour();

  if (compte) return <Navigate to={retour ?? '/'} replace />;

  return (
    <div className="mx-auto max-w-md">
      <title>Se connecter | Centre de formation</title>
      <h1 className="titre-page">Se connecter</h1>
      {retour && <p className="mb-4">Connectez-vous pour continuer.</p>}
      <FormulaireConnexion />
      <p className="mt-4">
        Pas encore de compte ?{' '}
        <Link to="/nouveau-compte" state={state}>
          Créer un compte
        </Link>
      </p>
    </div>
  );
}
