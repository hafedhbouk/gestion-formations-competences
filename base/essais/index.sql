-- La même recherche, sans puis avec l'index.
DROP INDEX inscription_apprenant;
EXPLAIN (ANALYZE, COSTS OFF, TIMING OFF)
SELECT * FROM inscription WHERE apprenant_id = 'a42';

CREATE INDEX inscription_apprenant ON inscription (apprenant_id);
EXPLAIN (ANALYZE, COSTS OFF, TIMING OFF)
SELECT * FROM inscription WHERE apprenant_id = 'a42';

SELECT pg_size_pretty(pg_relation_size('inscription')) AS donnees,
  pg_size_pretty(pg_relation_size('inscription_apprenant')) AS index;
