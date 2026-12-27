import { useQuery } from '@tanstack/react-query';
import { Link, useParams } from 'react-router';
import { AfficherRequete } from '../api/AfficherRequete.tsx';
import { requeteSuivi } from '../competences/requetes.ts';
import { TableauSuivi } from '../competences/TableauSuivi.tsx';
import { formaterJour } from '../sessions/dates.ts';

export function PageSuiviSession() {
  const { sessionId = '' } = useParams();
  const requete = useQuery(requeteSuivi(sessionId));

  return (
    <div className="mx-auto max-w-3xl">
      <title>Suivi d'une session | Centre de formation</title>
      <h1 className="titre-page">Suivi d'une session</h1>
      <p className="mb-4">
        <Link to="/mes-sessions">Revoir mes sessions</Link>
      </p>
      <AfficherRequete requete={requete}>
        {(suivi) => (
          <>
            <p className="mb-4">
              {suivi.session.formation.titre}, du{' '}
              {formaterJour(suivi.session.debut)} au{' '}
              {formaterJour(suivi.session.fin)}.{' '}
              {!suivi.terminee &&
                'Les compétences se valident après le dernier jour.'}
            </p>
            {suivi.apprenants.length > 0 ? (
              <TableauSuivi suivi={suivi} />
            ) : (
              <p>Personne n'est inscrit à cette session.</p>
            )}
          </>
        )}
      </AfficherRequete>
    </div>
  );
}
