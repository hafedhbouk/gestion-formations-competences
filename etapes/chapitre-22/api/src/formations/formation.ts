export type Domaine = 'developpement' | 'donnees' | 'reseaux';

export interface Formation {
  id: string;
  titre: string;
  domaine: Domaine;
  dureeHeures: number;
}

export type NouvelleFormation = Omit<Formation, 'id'>;
