import type { Role } from '../../src/comptes/compte.js';
import type { ClientBase } from '../../src/prisma/client.js';

// Exercice 4. Deux administrateurs peuvent se retirer le rôle ensemble :
// toutes les lignes concernées sont verrouillées, dans un ordre fixe.
export function changerRole(
  base: ClientBase,
  id: string,
  role: Role,
): Promise<'modifie' | 'dernier-administrateur'> {
  return base.transaction(async (tx) => {
    const { Utilisateur, JetonRenouvellement } = tx.orm.public;
    const administrateurs = await Utilisateur.where({ role: 'administrateur' })
      .orderBy((u) => u.id.asc())
      .forNoKeyUpdate()
      .all();

    const restants = administrateurs.filter((u) => u.id !== id);
    if (role !== 'administrateur' && restants.length === 0) {
      return 'dernier-administrateur';
    }
    await Utilisateur.where({ id }).updateFirst({ role });
    await JetonRenouvellement.where({ utilisateurId: id }).deleteAll();
    return 'modifie';
  });
}
