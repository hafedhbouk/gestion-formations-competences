import { Etiquette } from '../../../etapes/chapitre-15/interface/src/composants/Etiquette.tsx';
import { PlacesRestantes } from './PlacesRestantes.tsx';

type Props =
  | { etat: 'ouverte'; places: number }
  | { etat: 'commencee' }
  | { etat: 'annulee'; motif: string };

export function EtatSession(props: Props) {
  switch (props.etat) {
    case 'ouverte':
      return <PlacesRestantes places={props.places} />;
    case 'commencee':
      return <Etiquette>Commencée</Etiquette>;
    case 'annulee':
      return <Etiquette ton="complete">Annulée : {props.motif}</Etiquette>;
  }
}
