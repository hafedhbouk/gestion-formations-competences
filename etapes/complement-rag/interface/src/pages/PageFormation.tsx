import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router';
import { AfficherRequete } from '../api/AfficherRequete.tsx';
import { useCompte } from '../connexion/useCompte.ts';
import { requeteFormation } from '../formations/requetes.ts';
import { useFormationId } from '../formations/useFormationId.ts';
import { requeteSessions } from '../sessions/requetes.ts';
import { TableauSessions } from '../sessions/TableauSessions.tsx';

export function PageFormation() {
  const formationId = useFormationId();
  const formation = useQuery(requeteFormation(formationId));
  const sessions = useQuery(requeteSessions(formationId));

  const role = useCompte()?.role;
  const titrePage = formation.data?.titre ?? 'Formation';

  return (
    <div className="mx-auto max-w-3xl">
      <title>{`${titrePage} | Centre de formation`}</title>
      <h1 className="titre-page">{titrePage}</h1>
      <AfficherRequete requete={formation}>
        {({ presentation, dureeHeures }) => (
          <>
            <p className="mb-8">
              {presentation} Durée : {dureeHeures} heures.
            </p>
            <h2 className="titre-section">Sessions</h2>
            <AfficherRequete requete={sessions}>
              {(liste) => (
                <TableauSessions
                  sessions={liste}
                  peutSInscrire={!role || role === 'apprenant'}
                />
              )}
            </AfficherRequete>
            {role === 'responsable' && (
              <p className="flex flex-wrap gap-4">
                <Link to="sessions/nouvelle">Ouvrir une session</Link>
                <Link to="competences">Choisir les compétences visées</Link>
              </p>
            )}
          </>
        )}
      </AfficherRequete>
    </div>
  );
}
