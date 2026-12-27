-- La session de juin n'a aucun inscrit. Laquelle de ces requêtes la montre ?
\echo JOIN
SELECT s.id, count(i.id) AS inscrits
FROM session AS s
JOIN inscription AS i ON i.session_id = s.id
WHERE s.formation_id = 'f1'
GROUP BY s.id ORDER BY s.id;

\echo LEFT JOIN
SELECT s.id, count(i.id) AS inscrits
FROM session AS s
LEFT JOIN inscription AS i ON i.session_id = s.id AND i.statut = 'active'
WHERE s.formation_id = 'f1'
GROUP BY s.id ORDER BY s.id;

\echo LEFT JOIN, condition placée dans WHERE
SELECT s.id, count(i.id) AS inscrits
FROM session AS s
LEFT JOIN inscription AS i ON i.session_id = s.id
WHERE s.formation_id = 'f1' AND i.statut = 'active'
GROUP BY s.id ORDER BY s.id;

\echo LEFT JOIN, avec count(*)
SELECT s.id, count(*) AS inscrits
FROM session AS s
LEFT JOIN inscription AS i ON i.session_id = s.id AND i.statut = 'active'
WHERE s.formation_id = 'f1'
GROUP BY s.id ORDER BY s.id;
