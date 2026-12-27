-- Exercice 6. À lancer dans la base « volume ».
EXPLAIN (ANALYZE, COSTS OFF, TIMING OFF, SUMMARY OFF)
SELECT * FROM session WHERE debut >= '2026-11-01' ORDER BY debut LIMIT 20;

CREATE INDEX session_debut ON session (debut);
EXPLAIN (ANALYZE, COSTS OFF, TIMING OFF, SUMMARY OFF)
SELECT * FROM session WHERE debut >= '2026-11-01' ORDER BY debut LIMIT 20;

EXPLAIN (ANALYZE, COSTS OFF, TIMING OFF, SUMMARY OFF)
SELECT count(*) FROM inscription WHERE statut = 'active';
DROP INDEX session_debut;
