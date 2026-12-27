import type { Remplissage } from '@centre/contrats/statistiques';
import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router';
import { AfficherRequete } from '../api/AfficherRequete.tsx';
import { requeteRemplissage } from '../statistiques/requetes.ts';
import { TableauRemplissage } from '../statistiques/TableauRemplissage.tsx';

const totaliser = (
  sessions: Remplissage[],
  champ: 'inscrits' | 'capacite',
): number => sessions.reduce((somme, session) => somme + session[champ], 0);

export function PageTableauDeBord() {
  const remplissage = useQuery(requeteRemplissage);

  return (
    <div className="mx-auto max-w-3xl">
      <title>Sessions | Centre de formation</title>
      <h1 className="titre-page">Sessions à venir</h1>
      <p className="mb-4">
        <Link to="/formations/nouvelle">Créer une formation</Link>
      </p>
      <AfficherRequete requete={remplissage}>
        {(sessions) =>
          sessions.length > 0 ? (
            <>
              <p className="carte mb-8">
                {totaliser(sessions, 'inscrits')} places prises sur{' '}
                {totaliser(sessions, 'capacite')}, en {sessions.length} sessions
              </p>
              <TableauRemplissage sessions={sessions} />
            </>
          ) : (
            <p>Aucune session n'est prévue.</p>
          )
        }
      </AfficherRequete>
    </div>
  );
}
