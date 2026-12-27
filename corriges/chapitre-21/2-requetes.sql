-- Exercice 2a. Les formations sans aucune session.
SELECT f.titre
FROM formation AS f
LEFT JOIN session AS s ON s.formation_id = f.id
WHERE s.id IS NULL
ORDER BY f.titre;

-- 2b. Les heures animées par formateur.
SELECT u.nom, sum(f.duree_heures) AS heures
FROM session AS s
JOIN formation AS f ON f.id = s.formation_id
JOIN utilisateur AS u ON u.id = s.formateur_id
GROUP BY u.id;

-- 2c. Les personnes inscrites à quatre sessions au moins.
SELECT u.nom, count(*) AS sessions
FROM inscription AS i
JOIN utilisateur AS u ON u.id = i.apprenant_id
WHERE i.statut = 'active'
GROUP BY u.id
HAVING count(*) >= 4
ORDER BY sessions DESC, u.nom;
