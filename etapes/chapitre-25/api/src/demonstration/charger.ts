import type { ClientBase } from '../prisma/client.js';
import { hacher } from '../comptes/mot-de-passe.js';
import {
  FORMATIONS,
  INSCRIPTIONS,
  MOT_DE_PASSE,
  PERSONNES,
  SESSIONS,
} from './donnees.js';

export async function charger(base: ClientBase, jour: string): Promise<void> {
  const apres = (jours: number) => {
    const date = new Date(jour);
    date.setUTCDate(date.getUTCDate() + jours);
    return date.toISOString().slice(0, 10);
  };

  const empreinte = await hacher(MOT_DE_PASSE);

  await base.transaction(async (tx) => {
    const { Utilisateur, MotDePasse, Formation, Session, Inscription } =
      tx.orm.public;

    for (const personne of PERSONNES) {
      const courriel = `${personne.id}@centre.example`;
      const create = { ...personne, courriel };
      await Utilisateur.upsert({ create, update: {} });
      await MotDePasse.upsert({
        create: { utilisateurId: personne.id, empreinte },
        update: {},
      });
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
