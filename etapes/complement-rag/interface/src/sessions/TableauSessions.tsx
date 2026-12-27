import { Link } from 'react-router';
import { Etiquette } from '../composants/Etiquette.tsx';
import { aujourdHui, formaterJour } from './dates.ts';
import type { SessionProposee } from '@centre/contrats/session';

type Props = {
  sessions: SessionProposee[];
  peutSInscrire: boolean;
};

export function TableauSessions({ sessions, peutSInscrire }: Props) {
  const jour = aujourdHui();

  if (sessions.length === 0) {
    return <p>Aucune session n'est prévue pour le moment.</p>;
  }

  return (
    <table className="tableau">
      <caption>Sessions prévues</caption>
      <thead>
        <tr>
          <th scope="col">Début</th>
          <th scope="col">Places</th>
          <th scope="col">Inscription</th>
        </tr>
      </thead>
      <tbody>
        {sessions.map(({ id, debut, placesRestantes }) => (
          <tr key={id}>
            <th scope="row">{formaterJour(debut)}</th>
            <td>
              {placesRestantes > 0 ? (
                <Etiquette ton="ouverte">
                  Places libres : {placesRestantes}
                </Etiquette>
              ) : (
                <Etiquette ton="complete">Complète</Etiquette>
              )}
            </td>
            <td>
              {peutSInscrire && jour < debut && (
                <Link to={`inscription?session=${id}`}>
                  {placesRestantes > 0 ? "S'inscrire" : "Liste d'attente"}
                  <span className="sr-only"> le {formaterJour(debut)}</span>
                </Link>
              )}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
