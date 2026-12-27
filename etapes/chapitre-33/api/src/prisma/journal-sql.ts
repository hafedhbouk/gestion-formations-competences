import type { SqlMiddleware } from '@prisma/orm-postgres/family-runtime';

const TEXTE = Symbol('texte');

// Les valeurs restent hors du journal : elles peuvent être personnelles.
export function journalSql(ecrire: (sql: string) => void): SqlMiddleware {
  return {
    name: 'journal-sql',
    familyId: 'sql',
    async beforeEncode(plan, ctx) {
      ctx.state(TEXTE)['sql'] = plan.sql;
    },
    async activityEnded(_activite, resultat, ctx) {
      if (resultat.kind !== 'statement') return;
      const duree = resultat.latencyMs.toFixed(1);
      ecrire(`${duree} ms  ${String(ctx.state(TEXTE)['sql'])}`);
    },
  };
}
