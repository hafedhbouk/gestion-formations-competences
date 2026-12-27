-- Supprimer la session d'avril et reporter ses inscrits en juin.
BEGIN;
UPDATE inscription SET session_id = 's4'
WHERE session_id = 's3' AND statut = 'active';
DELETE FROM session WHERE id = 's3';
SELECT count(*) FROM inscription WHERE session_id = 's4';
ROLLBACK;

SELECT count(*) AS inscrits_en_avril FROM inscription
WHERE session_id = 's3' AND statut = 'active';
