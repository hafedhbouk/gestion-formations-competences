-- Demandes actives et annulées par domaine.
SELECT
  f.domaine,
  count(*) FILTER (WHERE i.statut = 'active') AS actives,
  count(*) FILTER (WHERE i.statut = 'annulee') AS annulees
FROM inscription AS i
JOIN session AS s ON s.id = i.session_id
JOIN formation AS f ON f.id = s.formation_id
GROUP BY f.domaine
ORDER BY actives DESC;
