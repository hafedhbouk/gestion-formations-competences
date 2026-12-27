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
