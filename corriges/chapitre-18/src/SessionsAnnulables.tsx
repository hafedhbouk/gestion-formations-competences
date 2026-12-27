import { useEffect, useState } from 'react';

type Props = {
  formationId: string;
  charger: (formationId: string, signal: AbortSignal) => Promise<string[]>;
};

type Etat =
  | { etape: 'chargement' }
  | { etape: 'echec' }
  | { etape: 'succes'; sessions: string[] };

function Sessions({ formationId, charger }: Props) {
  const [etat, setEtat] = useState<Etat>({ etape: 'chargement' });

  useEffect(() => {
    const controleur = new AbortController();
    const { signal } = controleur;
    charger(formationId, signal).then(
      (sessions) => {
        if (!signal.aborted) setEtat({ etape: 'succes', sessions });
      },
      () => {
        if (!signal.aborted) setEtat({ etape: 'echec' });
      },
    );
    return () => controleur.abort();
  }, [formationId, charger]);

  if (etat.etape === 'chargement') return <p role="status">Chargement…</p>;
  if (etat.etape === 'echec') return <p role="alert">Échec</p>;
  return <p>{etat.sessions.join(', ')}</p>;
}

// La clé fait repartir l'état de zéro pour chaque formation.
export function SessionsAnnulables(props: Props) {
  return <Sessions key={props.formationId} {...props} />;
}
