import type { InscriptionActive } from './inscription.ts';

export interface Notificateur {
  confirmer(inscription: InscriptionActive): Promise<void>;
}

export class NotificateurConsole implements Notificateur {
  async confirmer(inscription: InscriptionActive): Promise<void> {
    const { apprenantId, sessionId } = inscription;
    console.log(`Message à ${apprenantId} : inscrit à ${sessionId}`);
  }
}
