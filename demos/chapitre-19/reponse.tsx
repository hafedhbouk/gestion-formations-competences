import { useEffect, useState } from 'react';

interface Session {
  id: string;
  debut: string;
  placesRestantes: number;
}

export function ListeSessions({ formationId }: { formationId: string }) {
  const [sessions, setSessions] = useState<Session[]>([]);
  const [visibles, setVisibles] = useState<Session[]>([]);
  const [libres, setLibres] = useState(false);
  const [chargement, setChargement] = useState(true);

  useEffect(() => {
    fetch(`${import.meta.env['VITE_API']}/formations/${formationId}/sessions`)
      .then((reponse) => reponse.json())
      .then((donnees) => setSessions(donnees))
      .catch((erreur) => console.error(erreur))
      .finally(() => setChargement(false));
  }, [formationId]);

  useEffect(() => {
    setVisibles(
      libres ? sessions.filter((s) => s.placesRestantes > 0) : sessions,
    );
  }, [sessions, libres]);

  if (chargement) return <p>Chargement…</p>;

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
      <p>Sessions affichées : {visibles.length}</p>
      <ul>
        {visibles.map((session, index) => (
          <li key={index}>
            {session.debut}, places : {session.placesRestantes}
            <input aria-label={`Note du ${session.debut}`} />
          </li>
        ))}
      </ul>
    </section>
  );
}
