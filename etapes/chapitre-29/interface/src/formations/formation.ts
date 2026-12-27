import {
  type Domaine,
  schemaNouvelleFormation,
} from '@centre/contrats/formation';
import * as z from 'zod';

export const LIBELLES: Record<Domaine, string> = {
  conception: 'conception',
  developpement: 'développement',
  donnees: 'données',
  reseaux: 'réseaux',
};

export function estDomaine(valeur: string): valeur is Domaine {
  return Object.hasOwn(LIBELLES, valeur);
}

// Le champ donne un texte, la règle partagée attend un nombre.
export const schemaSaisieFormation = schemaNouvelleFormation.extend({
  dureeHeures: z
    .transform(Number)
    .pipe(schemaNouvelleFormation.shape.dureeHeures),
});
