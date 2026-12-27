import type { ClientBase } from '../../src/prisma/client.js';

export type Issue = 'annulee' | 'inconnue' | 'deja-annulee' | 'trop-tard';

// Exercice 4. La règle R4 : possible avant le début, la place est libérée.
export function annuler(
  base: ClientBase,
  id: string,
  jour: string,
): Promise<Issue> {
  return base.transaction(async (tx) => {
    const { Inscription, Session } = tx.orm.public;

    const inscription = await Inscription.where({ id })
      .forNoKeyUpdate()
      .first();
    if (!inscription) return 'inconnue';
    if (inscription.statut === 'annulee') return 'deja-annulee';

    const session = await Session.first({ id: inscription.sessionId });
    if (!session || jour >= session.debut) return 'trop-tard';

    await Inscription.where({ id }).updateFirst({
      statut: 'annulee',
      annuleeLe: jour,
    });
    return 'annulee';
  });
}
