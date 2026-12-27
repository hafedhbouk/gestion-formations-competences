import type { ClientBase } from '../prisma/client.js';
import { FORMATIONS, INSCRIPTIONS, PERSONNES, SESSIONS } from './donnees.js';

export async function charger(base: ClientBase, jour: string): Promise<void> {
  const apres = (jours: number) => {
    const date = new Date(jour);
    date.setUTCDate(date.getUTCDate() + jours);
    return date.toISOString().slice(0, 10);
  };

  await base.transaction(async (tx) => {
    const { Utilisateur, Formation, Session, Inscription } = tx.orm.public;

    for (const personne of PERSONNES) {
      const courriel = `${personne.id}@centre.example`;
      const create = { ...personne, courriel };
      await Utilisateur.upsert({ create, update: {} });
    }
    for (const formation of FORMATIONS) {
      await Formation.upsert({ create: formation, update: formation });
    }
    for (const { dans, jours, ...session } of SESSIONS) {
      const dates = { debut: apres(dans), fin: apres(dans + jours - 1) };
      await Session.upsert({ create: { ...session, ...dates }, update: dates });
    }
    for (const inscription of INSCRIPTIONS) {
      await Inscription.upsert({ create: inscription, update: {} });
    }
  });
}
