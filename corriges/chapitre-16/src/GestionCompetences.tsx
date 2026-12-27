import { useReducer, useState } from 'react';
import { type Competence, reduire } from './competences.ts';

const AUCUNE: readonly Competence[] = [];

export function GestionCompetences() {
  const [competences, agir] = useReducer(reduire, AUCUNE);
  const [libelle, setLibelle] = useState('');
  const validees = competences.filter((c) => c.validee).length;

  function ajouter() {
    agir({ type: 'ajouter', id: crypto.randomUUID(), libelle });
    setLibelle('');
  }

  return (
    <section>
      <label>
        Compétence{' '}
        <input value={libelle} onChange={(e) => setLibelle(e.target.value)} />
      </label>
      <button type="button" onClick={ajouter}>
        Ajouter
      </button>
      <p role="status">
        Validées : {validees} sur {competences.length}
      </p>
      <ul>
        {competences.map((c) => (
          <li key={c.id}>
            <label>
              <input
                type="checkbox"
                checked={c.validee}
                onChange={() => agir({ type: 'basculer', id: c.id })}
              />{' '}
              {c.libelle}
            </label>
            <button
              type="button"
              disabled={c.validee}
              onClick={() => agir({ type: 'retirer', id: c.id })}
            >
              Retirer {c.libelle}
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
