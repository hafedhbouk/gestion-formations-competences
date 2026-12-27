-- Données fictives, reprises du catalogue de la partie III.
BEGIN;

INSERT INTO utilisateur (id, nom, courriel, role) VALUES
  ('a1', 'Amina Trabelsi', 'amina.trabelsi@centre.example', 'apprenant'),
  ('a2', 'Bilal Gharbi', 'bilal.gharbi@centre.example', 'apprenant'),
  ('a3', 'Chaima Jaziri', 'chaima.jaziri@centre.example', 'apprenant'),
  ('a4', 'Driss Mansour', 'driss.mansour@centre.example', 'apprenant'),
  ('a5', 'Emna Zouari', 'emna.zouari@centre.example', 'apprenant'),
  ('a6', 'Farouk Khelifi', 'farouk.khelifi@centre.example', 'apprenant'),
  ('a7', 'Ghada Saidi', 'ghada.saidi@centre.example', 'apprenant'),
  ('a8', 'Hedi Mejri', 'hedi.mejri@centre.example', 'apprenant'),
  ('a9', 'Imen Chebbi', 'imen.chebbi@centre.example', 'apprenant'),
  ('a10', 'Jalel Hamdi', 'jalel.hamdi@centre.example', 'apprenant'),
  ('a11', 'Khadija Oueslati', 'khadija.oueslati@centre.example', 'apprenant'),
  ('a12', 'Lotfi Ferchichi', 'lotfi.ferchichi@centre.example', 'apprenant'),
  ('a13', 'Mouna Ayari', 'mouna.ayari@centre.example', 'apprenant'),
  ('u1', 'Salma Rekik', 'salma.rekik@centre.example', 'responsable'),
  ('u2', 'Karim Belhadj', 'karim.belhadj@centre.example', 'formateur'),
  ('u3', 'Ines Dridi', 'ines.dridi@centre.example', 'formateur');

INSERT INTO formation (id, titre, domaine, duree_heures, presentation) VALUES
  ('f1', 'Analyser des données avec SQL', 'donnees', 14,
    'Interroger une base, croiser des tables et vérifier ses résultats.'),
  ('f2', 'Construire une API avec NestJS', 'developpement', 21,
    'Concevoir les opérations d''un serveur, les valider et les tester.'),
  ('f3', 'Créer une interface avec React', 'developpement', 21,
    'Découper un écran en composants et gérer leur état.'),
  ('f4', 'Versionner un projet avec Git', 'developpement', 7,
    'Enregistrer, fusionner et relire un travail d''équipe.'),
  ('f5', 'Rendre un site accessible', 'conception', 14,
    'Structurer une page, contrôler les contrastes et le clavier, puis corriger les défauts trouvés avec des utilisateurs.'),
  ('f6', 'Représenter des données', 'donnees', 7,
    'Choisir un graphique et éviter les lectures trompeuses.');

INSERT INTO session (id, formation_id, debut, fin, capacite, formateur_id) VALUES
  ('s2', 'f1', '2027-03-15', '2027-03-16', 12, 'u2'),
  ('s3', 'f1', '2027-04-12', '2027-04-13', 12, 'u2'),
  ('s4', 'f1', '2027-06-07', '2027-06-08', 12, NULL),
  ('s6', 'f3', '2027-05-24', '2027-05-26', 10, 'u2'),
  ('s5', 'f4', '2027-05-03', '2027-05-03', 12, 'u2'),
  ('s7', 'f5', '2027-04-05', '2027-04-06', 8, 'u2');

INSERT INTO inscription
  (id, session_id, apprenant_id, statut, annulee_le) VALUES
  ('i1', 's2', 'a1', 'active', NULL),
  ('i2', 's2', 'a2', 'active', NULL),
  ('i3', 's2', 'a3', 'active', NULL),
  ('i4', 's2', 'a4', 'active', NULL),
  ('i5', 's2', 'a5', 'active', NULL),
  ('i6', 's2', 'a6', 'active', NULL),
  ('i7', 's2', 'a7', 'active', NULL),
  ('i8', 's2', 'a8', 'active', NULL),
  ('i9', 's2', 'a9', 'active', NULL),
  ('i10', 's2', 'a10', 'active', NULL),
  ('i11', 's2', 'a11', 'active', NULL),
  ('i12', 's2', 'a12', 'active', NULL),
  ('i13', 's3', 'a1', 'active', NULL),
  ('i14', 's3', 'a2', 'active', NULL),
  ('i15', 's3', 'a3', 'active', NULL),
  ('i16', 's3', 'a4', 'active', NULL),
  ('i17', 's3', 'a5', 'active', NULL),
  ('i18', 's3', 'a6', 'active', NULL),
  ('i19', 's3', 'a7', 'active', NULL),
  ('i20', 's6', 'a1', 'active', NULL),
  ('i21', 's6', 'a2', 'active', NULL),
  ('i22', 's6', 'a3', 'active', NULL),
  ('i23', 's6', 'a4', 'active', NULL),
  ('i24', 's5', 'a1', 'active', NULL),
  ('i25', 's5', 'a2', 'active', NULL),
  ('i26', 's5', 'a3', 'active', NULL),
  ('i27', 's5', 'a4', 'active', NULL),
  ('i28', 's5', 'a5', 'active', NULL),
  ('i29', 's5', 'a6', 'active', NULL),
  ('i30', 's5', 'a7', 'active', NULL),
  ('i31', 's5', 'a8', 'active', NULL),
  ('i32', 's5', 'a9', 'active', NULL),
  ('i33', 's5', 'a10', 'active', NULL),
  ('i34', 's5', 'a11', 'active', NULL),
  ('i35', 's5', 'a12', 'active', NULL),
  ('i36', 's7', 'a1', 'active', NULL),
  ('i37', 's7', 'a2', 'active', NULL),
  ('i38', 's7', 'a3', 'active', NULL),
  ('i39', 's7', 'a4', 'active', NULL),
  ('i40', 's7', 'a5', 'active', NULL),
  ('i41', 's7', 'a6', 'active', NULL),
  ('i42', 's3', 'a9', 'annulee', '2027-03-20');

INSERT INTO competence (id, libelle) VALUES
  ('c1', 'Écrire une requête SQL'),
  ('c2', 'Modéliser des données'),
  ('c3', 'Concevoir une API'),
  ('c4', 'Découper une interface en composants'),
  ('c5', 'Travailler avec Git'),
  ('c6', 'Rendre une page accessible'),
  ('c7', 'Choisir un graphique');

INSERT INTO competence_visee (formation_id, competence_id) VALUES
  ('f1', 'c1'),
  ('f1', 'c2'),
  ('f2', 'c2'),
  ('f2', 'c3'),
  ('f3', 'c4'),
  ('f4', 'c5'),
  ('f5', 'c6'),
  ('f6', 'c7');

INSERT INTO competence_acquise
  (apprenant_id, competence_id, session_id, formateur_id, validee_le) VALUES
  ('a1', 'c1', 's2', 'u2', '2027-03-17'),
  ('a1', 'c2', 's2', 'u2', '2027-03-17'),
  ('a2', 'c1', 's2', 'u2', '2027-03-17'),
  ('a3', 'c1', 's2', 'u2', '2027-03-18');

COMMIT;
