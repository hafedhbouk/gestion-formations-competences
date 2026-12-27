import { useQuery } from '@tanstack/react-query';
import { useState } from 'react';
import { AfficherRequete } from '../../etapes/chapitre-19/interface/src/api/AfficherRequete.tsx';
import { requeteSessions } from '../../etapes/chapitre-19/interface/src/sessions/requetes.ts';

export function ListeSessions({ formationId }: { formationId: string }) {
  const requete = useQuery(requeteSessions(formationId));
  const [libres, setLibres] = useState(false);

  return (
    <AfficherRequete requete={requete}>
      {(sessions) => {
        const visibles = libres
          ? sessions.filter((s) => s.placesRestantes > 0)
          : sessions;
        return (
          <section>
            <label>
              <input
                type="checkbox"
                checked={libres}
                onChange={(e) => setLibres(e.target.checked)}
              />
              Places libres seulement
            </label>
            <p role="status">Sessions affichées : {visibles.length}</p>
            <ul>
              {visibles.map((session) => (
                <li key={session.id}>
                  {session.debut}, places : {session.placesRestantes}
                  <input aria-label={`Note du ${session.debut}`} />
                </li>
              ))}
            </ul>
          </section>
        );
      }}
    </AfficherRequete>
  );
}
