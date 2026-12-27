import { Gabarit } from '../composants/Gabarit.tsx';
import { simulerSession } from '../formulaires/envois-simules.ts';
import { aujourdHui } from '../sessions/dates.ts';
import { FormulaireSession } from '../sessions/FormulaireSession.tsx';

export function PageNouvelleSession() {
  return (
    <Gabarit adresseActive="/sessions">
      <div className="mx-auto max-w-3xl">
        <h1 className="titre-page">
          Ouvrir une session : Analyser des données avec SQL
        </h1>
        <p className="mb-4">Tous les champs sont obligatoires.</p>
        <FormulaireSession aujourdHui={aujourdHui} envoyer={simulerSession} />
      </div>
    </Gabarit>
  );
}
