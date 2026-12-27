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

export type Session = {
  id: string;
  formationId: string;
  debut: string;
  fin: string;
  capacite: number;
  formateurId?: string;
};

type InscriptionBase = {
  id: string;
  sessionId: string;
  apprenantId: string;
};

export type InscriptionActive = InscriptionBase & {
  statut: 'active';
};

export type InscriptionAnnulee = InscriptionBase & {
  statut: 'annulee';
  annuleeLe: string;
};

export type Inscription = InscriptionActive | InscriptionAnnulee;

export type Competence = {
  id: string;
  libelle: string;
};

// Une formation vise plusieurs compétences, et réciproquement.
export type CompetenceVisee = {
  formationId: string;
  competenceId: string;
};
