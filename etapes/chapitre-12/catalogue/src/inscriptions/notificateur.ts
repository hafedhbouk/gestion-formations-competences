import type { InscriptionActive } from './inscription.ts';

export interface Notificateur {
  confirmer(inscription: InscriptionActive): void;
}

export class NotificateurConsole implements Notificateur {
  confirmer({ apprenantId, sessionId }: InscriptionActive): void {
    console.log(`Message à ${apprenantId} : inscrit à ${sessionId}`);
  }
}
