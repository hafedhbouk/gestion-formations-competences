-- US9 : le remplissage des sessions à venir.
SELECT
  f.titre,
  s.debut,
  count(i.id) AS inscrits,
  s.capacite - count(i.id) AS places
FROM session AS s
JOIN formation AS f ON f.id = s.formation_id
LEFT JOIN inscription AS i
  ON i.session_id = s.id AND i.statut = 'active'
WHERE s.debut > '2027-04-01'
GROUP BY s.id, f.titre
ORDER BY s.debut;
