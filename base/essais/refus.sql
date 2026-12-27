-- Six écritures que la base doit refuser. psql continue après chaque erreur.
INSERT INTO session (formation_id, debut, fin, capacite)
VALUES ('f1', '2027-09-06', '2027-09-07', 0);

INSERT INTO session (formation_id, debut, fin, capacite)
VALUES ('f1', '2027-09-06', '2027-09-05', 12);

INSERT INTO session (formation_id, debut, fin, capacite)
VALUES ('f9', '2027-09-06', '2027-09-07', 12);

INSERT INTO inscription (session_id, apprenant_id)
VALUES ('s3', 'a1');

UPDATE inscription SET statut = 'annulee' WHERE id = 'i13';

DELETE FROM session WHERE id = 's3';
