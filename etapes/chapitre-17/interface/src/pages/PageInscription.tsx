import { Gabarit } from '../composants/Gabarit.tsx';
import { simulerInscription } from '../formulaires/envois-simules.ts';
import { FormulaireInscription } from '../inscriptions/FormulaireInscription.tsx';
import { SESSIONS_SQL } from '../sessions/donnees.ts';

export function PageInscription() {
  return (
    <Gabarit>
      <div className="mx-auto max-w-3xl">
        <h1 className="titre-page">
          S'inscrire : Analyser des données avec SQL
        </h1>
        <p className="mb-4">
          Tous les champs sont obligatoires, sauf le dernier.
        </p>
        <FormulaireInscription
          sessions={SESSIONS_SQL}
          envoyer={simulerInscription}
        />
      </div>
    </Gabarit>
  );
}
