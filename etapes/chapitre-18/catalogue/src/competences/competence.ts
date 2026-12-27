export type Competence = {
  id: string;
  libelle: string;
};

// Une formation vise plusieurs compétences, et réciproquement.
export type CompetenceVisee = {
  formationId: string;
  competenceId: string;
};
