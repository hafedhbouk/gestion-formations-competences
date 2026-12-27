import type {
  Notificateur,
} from '../../etapes/chapitre-12/catalogue/src/inscriptions/notificateur.ts';

export class NotificateurMuet implements Notificateur {
  confirme(): void {}
}
