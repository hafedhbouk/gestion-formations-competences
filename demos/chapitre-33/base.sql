-- Personnes fictives : les domaines .example n'existent pas.
DROP TABLE IF EXISTS personnes;
CREATE TABLE personnes (
  id integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  nom text NOT NULL,
  courriel text NOT NULL,
  mot_de_passe_hache text NOT NULL,
  telephone text NOT NULL,
  role text NOT NULL
);
INSERT INTO personnes
  (nom, courriel, mot_de_passe_hache, telephone, role)
VALUES
  ('Amira Ben Salah', 'amira@centre.example', 'empreinte-1',
   '+216 00 000 001', 'apprenant'),
  ('Karim Trabelsi', 'karim@centre.example', 'empreinte-2',
   '+216 00 000 002', 'apprenant'),
  ('Leïla Mansour', 'leila@centre.example', 'empreinte-3',
   '+216 00 000 003', 'administrateur');
