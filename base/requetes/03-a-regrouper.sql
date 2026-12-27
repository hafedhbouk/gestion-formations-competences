-- Sessions à venir remplies à moins de la moitié.
SELECT s.id, s.debut, s.capacite, count(i.id) AS inscrits
FROM session AS s
LEFT JOIN inscription AS i
  ON i.session_id = s.id AND i.statut = 'active'
WHERE s.debut > '2027-04-01'
GROUP BY s.id
HAVING count(i.id) < s.capacite / 2.0
ORDER BY s.debut;
