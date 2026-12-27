-- Exercice 3. Faux : chaque capacité est comptée une fois par inscrit.
SELECT f.domaine, sum(s.capacite) AS places
FROM session AS s
JOIN formation AS f ON f.id = s.formation_id
LEFT JOIN inscription AS i ON i.session_id = s.id AND i.statut = 'active'
GROUP BY f.domaine ORDER BY f.domaine;

-- Juste : on compte les inscrits par session, puis on additionne.
WITH remplissage AS (
  SELECT s.id, s.formation_id, s.capacite, count(i.id) AS inscrits
  FROM session AS s
  LEFT JOIN inscription AS i ON i.session_id = s.id AND i.statut = 'active'
  GROUP BY s.id
)
SELECT
  f.domaine,
  sum(r.capacite) AS places,
  sum(r.inscrits) AS inscrits,
  round(100.0 * sum(r.inscrits) / sum(r.capacite)) AS taux
FROM remplissage AS r
JOIN formation AS f ON f.id = r.formation_id
GROUP BY f.domaine ORDER BY f.domaine;
