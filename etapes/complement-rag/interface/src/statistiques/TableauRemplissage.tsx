import type { Remplissage } from '@centre/contrats/statistiques';
import { formaterJour } from '../sessions/dates.ts';

type Props = {
  sessions: Remplissage[];
};

export function TableauRemplissage({ sessions }: Props) {
  return (
    <div className="overflow-x-auto">
      <table className="tableau">
        <caption>Sessions à venir, de la plus remplie à la moins</caption>
        <thead>
          <tr>
            <th scope="col">Formation</th>
            <th scope="col">Début</th>
            <th scope="col">Inscrits</th>
            <th scope="col">Remplissage</th>
          </tr>
        </thead>
        <tbody>
          {sessions.map(({ id, titre, debut, inscrits, capacite }) => (
            <tr key={id}>
              <th scope="row">{titre}</th>
              <td>{formaterJour(debut)}</td>
              <td>
                {inscrits} sur {capacite}
              </td>
              <td>
                <span className="block h-3 min-w-32 border border-contour">
                  <span
                    className="block h-full bg-principale"
                    style={{ width: `${(100 * inscrits) / capacite}%` }}
                  />
                </span>
                {Math.round((100 * inscrits) / capacite)} %
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
