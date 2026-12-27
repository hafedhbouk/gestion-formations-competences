import { Bouton } from '../composants/Bouton.tsx';
import { useSuivies } from './contexte.ts';

type Props = {
  formation: { id: string; titre: string };
};

export function BoutonSuivre({ formation }: Props) {
  const { suivies, basculer } = useSuivies();
  const suivie = suivies.includes(formation.id);

  return (
    <Bouton variante="secondaire" onClick={() => basculer(formation.id)}>
      {suivie ? 'Ne plus suivre' : 'Suivre'}
      <span className="sr-only"> : {formation.titre}</span>
    </Bouton>
  );
}
