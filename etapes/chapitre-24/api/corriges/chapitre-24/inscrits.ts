import type { ClientBase } from '../../src/prisma/client.js';

// Exercice 3. Le courriel n'est pas lu : la liste n'en a pas besoin.
export const listerInscrits = (base: ClientBase, sessionId: string) =>
  base.orm.public.Inscription.where({ sessionId, statut: 'active' })
    .select('id', 'inscriteLe')
    .include('apprenant', (a) => a.select('id', 'nom'))
    .orderBy((i) => i.inscriteLe.asc())
    .all();
