import type { Domaine } from './formation.ts';

export const LIBELLES: Record<Domaine, string> = {
  conception: 'conception',
  developpement: 'développement',
  donnees: 'données',
  reseaux: 'réseaux',
};

export function estDomaine(valeur: unknown): valeur is Domaine {
  return typeof valeur === 'string' && Object.hasOwn(LIBELLES, valeur);
}
