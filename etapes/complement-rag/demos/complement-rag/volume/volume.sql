-- psql "$DATABASE_URL" -f demos/complement-rag/volume/volume.sql
-- 50 000 vecteurs tirés au hasard autour de 500 centres : un essai de
-- durée, sans rapport avec de vrais documents. Tout disparaît à la fin.
\timing on
BEGIN;
SELECT setseed(0.42);
CREATE TEMP TABLE centre_essai AS
  SELECT c, (SELECT array_agg(random() - 0.5) FROM generate_series(1, 768)
             WHERE c = c) AS v
  FROM generate_series(1, 500) AS c;
CREATE TEMP TABLE essai AS
  SELECT n, (SELECT array_agg(x + (random() - 0.5) * 0.8)
             FROM unnest(v) AS x WHERE n = n)::vector(768) AS vecteur
  FROM generate_series(1, 50000) AS n
  JOIN centre_essai ON c = 1 + n % 500;
ANALYZE essai;
SET LOCAL max_parallel_workers_per_gather = 0;

\echo Recherche exacte
EXPLAIN (ANALYZE, COSTS OFF, TIMING OFF)
SELECT n FROM essai
ORDER BY vecteur <=> (SELECT vecteur FROM essai WHERE n = 7) LIMIT 4;

\echo Construction de l’index
SET LOCAL maintenance_work_mem = '1GB';
CREATE INDEX ON essai USING hnsw (vecteur vector_cosine_ops);

\echo Recherche avec l’index
EXPLAIN (ANALYZE, COSTS OFF, TIMING OFF)
SELECT n FROM essai
ORDER BY vecteur <=> (SELECT vecteur FROM essai WHERE n = 7) LIMIT 4;
ROLLBACK;
