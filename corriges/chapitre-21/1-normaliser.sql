-- Exercice 1. Le tableau d'origine, découpé en trois tables.
CREATE TEMP TABLE salle (nom text PRIMARY KEY, places integer NOT NULL);
CREATE TEMP TABLE materiel (nom text PRIMARY KEY);
CREATE TEMP TABLE salle_materiel (
  salle    text REFERENCES salle (nom),
  materiel text REFERENCES materiel (nom),
  PRIMARY KEY (salle, materiel)
);
INSERT INTO salle VALUES ('Carthage', 12), ('Mahdia', 20);
INSERT INTO materiel VALUES ('projecteur'), ('écrans doubles');
INSERT INTO salle_materiel VALUES
  ('Carthage', 'projecteur'), ('Mahdia', 'projecteur'),
  ('Mahdia', 'écrans doubles');
SELECT salle FROM salle_materiel WHERE materiel = 'écrans doubles';
