export type Domaine =
  | 'conception'
  | 'developpement'
  | 'donnees'
  | 'reseaux';

export type Formation = {
  id: string;
  titre: string;
  domaine: Domaine;
  dureeHeures: number;
};

export type NouvelleFormation = Omit<Formation, 'id'>;
export type ModificationFormation = Partial<NouvelleFormation>;
