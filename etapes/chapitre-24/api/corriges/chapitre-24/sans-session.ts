import type { ClientBase } from '../../src/prisma/client.js';

// Exercice 1. La condition porte sur une relation, sans rien charger d'elle.
export const listerSansSession = (base: ClientBase, jour: string) =>
  base.orm.public.Formation.where((f) =>
    f.sessions.none((s) => s.debut.gt(jour)),
  )
    .orderBy((f) => f.titre.asc())
    .all();
