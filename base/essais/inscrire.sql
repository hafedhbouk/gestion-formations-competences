-- Une inscription sûre : la ligne de la session est réservée d'abord.
BEGIN;
SELECT capacite FROM session WHERE id = 's7' FOR UPDATE;
SELECT count(*) FROM inscription
WHERE session_id = 's7' AND statut = 'active';
INSERT INTO inscription (session_id, apprenant_id) VALUES ('s7', 'a8');
COMMIT;
