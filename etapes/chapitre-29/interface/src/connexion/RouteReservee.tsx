import type { Role } from '@centre/contrats/compte';
import { Navigate, Outlet, useLocation } from 'react-router';
import { useCompte } from './useCompte.ts';

type Props = {
  roles: Role[];
};

// Une aide pour la personne. La protection reste celle du serveur.
export function RouteReservee({ roles }: Props) {
  const compte = useCompte();
  const { pathname, search } = useLocation();

  if (compte === undefined) return <p role="status">Chargement…</p>;
  if (compte === null) {
    const retour = pathname + search;
    return <Navigate to="/connexion" state={{ retour }} replace />;
  }
  if (!roles.includes(compte.role)) {
    return (
      <>
        <title>Accès refusé | Centre de formation</title>
        <h1 className="titre-page">Accès refusé</h1>
        <p>Votre rôle ne permet pas d'ouvrir cette page.</p>
      </>
    );
  }
  return <Outlet />;
}
