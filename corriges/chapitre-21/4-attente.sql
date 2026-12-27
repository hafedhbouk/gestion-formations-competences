-- Exercice 4. Une liste d'attente.
BEGIN;
CREATE TABLE attente (
  session_id   text REFERENCES session (id),
  apprenant_id text REFERENCES utilisateur (id),
  demandee_le  timestamptz NOT NULL DEFAULT clock_timestamp(),
  PRIMARY KEY (session_id, apprenant_id)
);
INSERT INTO attente (session_id, apprenant_id) VALUES ('s5', 'a13');

-- Une place se libère : la première personne passe d'une table à l'autre.
UPDATE inscription SET statut = 'annulee', annulee_le = '2027-04-01'
WHERE id = 'i24';
WITH premiere AS (
  DELETE FROM attente
  WHERE (session_id, apprenant_id) = (
    SELECT session_id, apprenant_id FROM attente
    WHERE session_id = 's5' ORDER BY demandee_le, apprenant_id LIMIT 1
  )
  RETURNING session_id, apprenant_id
)
INSERT INTO inscription (session_id, apprenant_id)
SELECT session_id, apprenant_id FROM premiere
RETURNING session_id, apprenant_id, statut;
ROLLBACK;
