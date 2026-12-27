-- Schéma de l'application. À exécuter dans une base vide.
BEGIN;

CREATE TABLE utilisateur (
  id       text PRIMARY KEY DEFAULT gen_random_uuid(),
  nom      text NOT NULL,
  courriel text NOT NULL UNIQUE CHECK (courriel = lower(courriel)),
  role     text NOT NULL DEFAULT 'apprenant'
    CHECK (role IN ('apprenant', 'formateur', 'responsable', 'administrateur'))
);

CREATE TABLE formation (
  id           text PRIMARY KEY DEFAULT gen_random_uuid(),
  titre        text NOT NULL,
  domaine      text NOT NULL
    CHECK (domaine IN ('conception', 'developpement', 'donnees', 'reseaux')),
  duree_heures integer NOT NULL CHECK (duree_heures > 0),
  presentation text NOT NULL
);

CREATE TABLE session (
  id           text PRIMARY KEY DEFAULT gen_random_uuid(),
  formation_id text NOT NULL REFERENCES formation (id),
  formateur_id text REFERENCES utilisateur (id),
  debut        date NOT NULL,
  fin          date NOT NULL,
  capacite     integer NOT NULL,
  CONSTRAINT capacite_minimale CHECK (capacite >= 1),
  CONSTRAINT dates_dans_l_ordre CHECK (fin >= debut)
);

CREATE TABLE inscription (
  id           text PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id   text NOT NULL REFERENCES session (id),
  apprenant_id text NOT NULL REFERENCES utilisateur (id),
  inscrite_le  timestamptz NOT NULL DEFAULT now(),
  statut       text NOT NULL DEFAULT 'active'
    CHECK (statut IN ('active', 'annulee')),
  annulee_le   date,
  CONSTRAINT date_si_annulee
    CHECK ((statut = 'annulee') = (annulee_le IS NOT NULL))
);

-- R2 : une seule inscription active par personne et par session.
CREATE UNIQUE INDEX inscription_active_unique
  ON inscription (session_id, apprenant_id)
  WHERE statut = 'active';

CREATE TABLE competence (
  id      text PRIMARY KEY DEFAULT gen_random_uuid(),
  libelle text NOT NULL UNIQUE
);

CREATE TABLE competence_visee (
  formation_id  text REFERENCES formation (id) ON DELETE CASCADE,
  competence_id text REFERENCES competence (id),
  PRIMARY KEY (formation_id, competence_id)
);

CREATE TABLE competence_acquise (
  apprenant_id  text REFERENCES utilisateur (id),
  competence_id text REFERENCES competence (id),
  session_id    text NOT NULL REFERENCES session (id),
  formateur_id  text NOT NULL REFERENCES utilisateur (id),
  validee_le    date NOT NULL,
  PRIMARY KEY (apprenant_id, competence_id)
);

CREATE INDEX session_formation ON session (formation_id);
CREATE INDEX inscription_apprenant ON inscription (apprenant_id);

COMMIT;
