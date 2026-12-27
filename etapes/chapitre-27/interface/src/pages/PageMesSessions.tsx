import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router';
import { AfficherRequete } from '../api/AfficherRequete.tsx';
import { requeteMesSessions } from '../competences/requetes.ts';
import { formaterJour } from '../sessions/dates.ts';

export function PageMesSessions() {
  const sessions = useQuery(requeteMesSessions);

  return (
    <div className="mx-auto max-w-3xl">
      <title>Mes sessions | Centre de formation</title>
      <h1 className="titre-page">Mes sessions</h1>
      <AfficherRequete requete={sessions}>
        {(liste) =>
          liste.length > 0 ? (
            <ul role="list" className="grid gap-4">
              {liste.map(({ id, debut, formation }) => (
                <li key={id} className="carte">
                  <Link to={id}>
                    {formation.titre}, {formaterJour(debut)}
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p>Aucune session ne vous est confiée pour le moment.</p>
          )
        }
      </AfficherRequete>
    </div>
  );
}
