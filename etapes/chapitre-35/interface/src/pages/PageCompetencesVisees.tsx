import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router';
import { AfficherRequete } from '../api/AfficherRequete.tsx';
import { FormulaireVisees } from '../competences/FormulaireVisees.tsx';
import { requeteVisees } from '../competences/visees.ts';
import { requeteFormation } from '../formations/requetes.ts';
import { useFormationId } from '../formations/useFormationId.ts';

export function PageCompetencesVisees() {
  const formationId = useFormationId();
  const formation = useQuery(requeteFormation(formationId));
  const visees = useQuery(requeteVisees(formationId));

  return (
    <div className="mx-auto max-w-3xl">
      <title>Compétences visées | Centre de formation</title>
      <h1 className="titre-page">Compétences visées</h1>
      <AfficherRequete requete={formation}>
        {({ titre, presentation }) => (
          <>
            <p className="mb-2">
              <Link to={`/formations/${formationId}`}>{titre}</Link>
            </p>
            <p className="mb-6">{presentation}</p>
          </>
        )}
      </AfficherRequete>
      <AfficherRequete requete={visees}>
        {(liste) => (
          <FormulaireVisees
            key={formationId}
            formationId={formationId}
            visees={liste}
          />
        )}
      </AfficherRequete>
    </div>
  );
}
