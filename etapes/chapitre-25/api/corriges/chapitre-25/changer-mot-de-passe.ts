import { hacher, verifier } from '../../src/comptes/mot-de-passe.js';
import type { ClientBase } from '../../src/prisma/client.js';

// Exercice 3. L'ancien mot de passe protège d'une session laissée ouverte.
export async function changerMotDePasse(
  base: ClientBase,
  utilisateurId: string,
  ancien: string,
  nouveau: string,
): Promise<boolean> {
  const { MotDePasse } = base.orm.public;
  const actuel = await MotDePasse.first({ utilisateurId });
  if (!actuel || !(await verifier(ancien, actuel.empreinte))) return false;

  const empreinte = await hacher(nouveau);
  await base.transaction(async (tx) => {
    const { MotDePasse, JetonRenouvellement } = tx.orm.public;
    await MotDePasse.where({ utilisateurId }).updateFirst({ empreinte });
    await JetonRenouvellement.where({ utilisateurId }).deleteAll();
  });
  return true;
}
