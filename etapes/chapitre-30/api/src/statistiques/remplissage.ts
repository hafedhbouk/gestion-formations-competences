import type { ClientBase } from '../prisma/client.js';

// US9 : le remplissage des sessions à venir, et leur rang.
export function lireRemplissage(base: ClientBase, jour: string) {
  const requete = base.raw.sql`
    SELECT s.id, f.titre, s.debut, s.capacite,
      count(i.id)::int AS inscrits,
      rank() OVER (ORDER BY count(i.id)::float8 / s.capacite DESC)::int
        AS rang
    FROM session AS s
    JOIN formation AS f ON f.id = s.formation_id
    LEFT JOIN inscription AS i
      ON i.session_id = s.id AND i.statut = 'active'
    WHERE s.debut > ${jour}::date
    GROUP BY s.id, f.titre
    ORDER BY rang, s.debut`
    .returnsRow({
      id: 'pg/text@1',
      titre: 'pg/text@1',
      debut: 'pg/date-string@1',
      capacite: 'pg/int4@1',
      inscrits: 'pg/int4@1',
      rang: 'pg/int4@1',
    })
    .build();

  return base.query(requete);
}
