-- Un volume plausible, à créer dans une base séparée après schema.sql.
INSERT INTO utilisateur (id, nom, courriel)
SELECT 'a' || n, 'Personne ' || n, 'a' || n || '@centre.example'
FROM generate_series(1, 20000) AS n;

INSERT INTO formation (id, titre, domaine, duree_heures, presentation)
SELECT 'f' || n, 'Formation ' || n, 'donnees', 14, 'Essai'
FROM generate_series(1, 500) AS n;

INSERT INTO session (id, formation_id, debut, fin, capacite)
SELECT 's' || n, 'f' || (n % 500 + 1),
  DATE '2020-01-06' + n % 2500, DATE '2020-01-07' + n % 2500, 20
FROM generate_series(1, 10000) AS n;

INSERT INTO inscription (session_id, apprenant_id)
SELECT 's' || s, 'a' || ((s * 17 + p * 977) % 20000 + 1)
FROM generate_series(1, 10000) AS s, generate_series(1, 20) AS p;

ANALYZE;
