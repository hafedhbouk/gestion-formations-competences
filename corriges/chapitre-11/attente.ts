// Exercice 4 : l'union gagne un troisième état.
import type {
  InscriptionActive, InscriptionAnnulee,
} from '../../etapes/chapitre-11/catalogue/src/modele.ts';

export type InscriptionEnAttente = {
  id: string;
  sessionId: string;
  apprenantId: string;
  statut: 'en-attente';
  rang: number;
};

export type Inscription =
  | InscriptionActive
  | InscriptionAnnulee
  | InscriptionEnAttente;

export function decrire(inscription: Inscription): string {
  switch (inscription.statut) {
    case 'active':
      return 'Inscription active';
    case 'annulee':
      return `Annulée le ${inscription.annuleeLe}`;
    case 'en-attente':
      return `En attente, rang ${inscription.rang}`;
    default: {
      const oubli: never = inscription;
      return oubli;
    }
  }
}
