-- Exercice 5. Une session annulée reste dans la base.
BEGIN;
ALTER TABLE session
  ADD COLUMN annulee_le date,
  ADD COLUMN motif_annulation text,
  ADD CONSTRAINT motif_si_annulee
    CHECK ((annulee_le IS NULL) = (motif_annulation IS NULL));

UPDATE session SET annulee_le = '2027-04-02', motif_annulation = 'Salle fermée'
WHERE id = 's3';
UPDATE inscription SET statut = 'annulee', annulee_le = '2027-04-02'
WHERE session_id = 's3' AND statut = 'active';

SELECT s.id, s.motif_annulation, count(i.id) AS personnes_a_prevenir
FROM session AS s
JOIN inscription AS i ON i.session_id = s.id AND i.annulee_le = s.annulee_le
WHERE s.id = 's3'
GROUP BY s.id;
ROLLBACK;
