import { Link } from 'react-router';
import { Etiquette } from '../composants/Etiquette.tsx';
import { formaterJour } from './dates.ts';
import type { SessionProposee } from './session.ts';

type Props = {
  sessions: SessionProposee[];
};

export function TableauSessions({ sessions }: Props) {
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
              {placesRestantes > 0 && (
                <Link to={`inscription?session=${id}`}>
                  S'inscrire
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
