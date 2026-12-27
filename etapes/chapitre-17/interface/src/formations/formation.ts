export type Domaine = 'conception' | 'developpement' | 'donnees' | 'reseaux';

export type Formation = {
  id: string;
  titre: string;
  domaine: Domaine;
  dureeHeures: number;
  presentation: string;
};

export const LIBELLES: Record<Domaine, string> = {
  conception: 'conception',
  developpement: 'développement',
  donnees: 'données',
  reseaux: 'réseaux',
};

export function estDomaine(valeur: string): valeur is Domaine {
  return Object.hasOwn(LIBELLES, valeur);
}
