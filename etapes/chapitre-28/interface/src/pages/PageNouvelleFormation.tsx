import { Link } from 'react-router';
import { FormulaireFormation } from '../formations/FormulaireFormation.tsx';
import { useCreerFormation } from '../formations/requetes.ts';

export function PageNouvelleFormation() {
  const creation = useCreerFormation();

  return (
    <div className="mx-auto max-w-3xl">
      <title>Créer une formation | Centre de formation</title>
      <h1 className="titre-page">Créer une formation</h1>
      <p className="mb-4">
        <Link to="/sessions">Revoir les sessions</Link>
      </p>
      <FormulaireFormation envoyer={creation.mutateAsync} />
    </div>
  );
}
