import { useState } from 'react';
import {
  type Formation,
  LIBELLES,
} from '../../../etapes/chapitre-16/interface/src/formations/formation.ts';

const MAXIMUM = 3;

export function Comparateur({ formations }: { formations: Formation[] }) {
  const [choix, setChoix] = useState<readonly string[]>([]);
  const comparees = formations.filter((f) => choix.includes(f.id));
  const complet = choix.length >= MAXIMUM;

  function basculer(id: string) {
    setChoix(
      choix.includes(id) ? choix.filter((c) => c !== id) : [...choix, id],
    );
  }

  return (
    <>
      <fieldset>
        <legend>Formations à comparer, {MAXIMUM} au plus</legend>
        {formations.map((f) => (
          <label key={f.id}>
            <input
              type="checkbox"
              checked={choix.includes(f.id)}
              disabled={complet && !choix.includes(f.id)}
              onChange={() => basculer(f.id)}
            />{' '}
            {f.titre}
          </label>
        ))}
      </fieldset>
      <p role="status">
        Choisies : {choix.length} sur {MAXIMUM}
      </p>
      {comparees.length >= 2 && (
        <table>
          <caption>Comparaison</caption>
          <thead>
            <tr>
              <th scope="col">Formation</th>
              <th scope="col">Durée</th>
              <th scope="col">Domaine</th>
            </tr>
          </thead>
          <tbody>
            {comparees.map((f) => (
              <tr key={f.id}>
                <th scope="row">{f.titre}</th>
                <td>{f.dureeHeures} heures</td>
                <td>{LIBELLES[f.domaine]}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </>
  );
}
