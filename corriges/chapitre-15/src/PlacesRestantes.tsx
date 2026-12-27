import { Etiquette } from '../../../etapes/chapitre-15/interface/src/composants/Etiquette.tsx';

type Props = {
  places: number;
};

export function PlacesRestantes({ places }: Props) {
  if (places <= 0) return <Etiquette ton="complete">Complète</Etiquette>;

  return (
    <Etiquette ton="ouverte">
      {places} {places === 1 ? 'place' : 'places'}
    </Etiquette>
  );
}
