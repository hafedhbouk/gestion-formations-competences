# Gestion des formations et des compétences

Application de publication d'un catalogue de formations, d'inscription aux
sessions et de suivi des compétences.

## Contenu

- `docs/` : cahier des charges, ressources de l'API, conditions de livraison, exploitation, grille de relecture, registre des dépendances
- `pages/` : pages HTML de la partie II
- `maquette/` : pages réécrites avec Tailwind CSS
- `catalogue/` : règles de calcul et rapport en TypeScript, page des sessions et tests
- `contrats/` : schémas Zod et types partagés par `interface/` et `api/` (chapitre 27)
- `interface/` : application React, à partir du chapitre 15
- `api/` : API NestJS, reliée à PostgreSQL depuis le chapitre 24, avec comptes et droits depuis le chapitre 25 (voir `api/README.md`)
- `essais/` : parcours et contrôles d'accessibilité dans Chrome avec Playwright (chapitres 26 à 28 ; voir `essais/README.md`)
- `api-express/` : petite API de lecture du chapitre 20, à comparer avec `api/` (NestJS)
- `base/` : schéma PostgreSQL, données fictives et requêtes du chapitre 21
- `exploitation/` : déployer, sauvegarder, restaurer et surveiller (chapitre 30)
- `demos/` : programmes de démonstration ; `demos/chapitre-31/` évalue une demande faite à un modèle de langage, `demos/chapitre-34/` compare trois consignes de l'application, `demos/chapitre-35/` conserve le journal de l'agent
- `corriges/` : solutions des exercices, par chapitre
- `etapes/` : état du code à la fin de chaque chapitre ; `etapes/complement-rag/` ajoute la recherche documentaire du complément en ligne
- `outils/` : registre des dépendances et fiche d'un paquet npm (chapitre 33)
- `AGENTS.md` : règles du dépôt pour les agents de code (chapitre 31)

## Prérequis

Node.js 26, Git et PostgreSQL 19 ou 16.

## Lancer l'application complète

`contrats`, `api`, `interface` et `essais` sont les espaces de travail d'un même dépôt : une seule installation, à la racine.

1. `npm ci`
2. Préparez la base et `api/.env` comme l'explique `api/README.md`, avec `PORT=4013`.
3. Dans un terminal, `npm run api`. Dans un second, `npm run interface`.
4. Ouvrez http://localhost:5173

Comptes de démonstration : `a1` à `a5` (apprenants), `u1` (responsable), `u2` (formateur), `u3` (administrateur), à l'adresse `@centre.example`. La proposition de compétences (chapitre 34) fonctionne sans modèle, avec le seul catalogue ; `api/README.md` explique comment en brancher un. `npm run types` contrôle tous les paquets, `npm test` lance les tests qui n'ont pas besoin de la base. `npm run controle` lance tous les contrôles ; il demande les bases `centre_essais` et `centre_parcours`. Les autres dossiers gardent leur propre installation.

## Lancer l'application dans des conteneurs

Docker avec `docker compose` suffit : ni Node.js ni PostgreSQL à installer. Essayé sous Linux avec Docker 29.10 et Compose 5.8.

1. Copiez `.env.example` vers `.env` et produisez les deux secrets avec `openssl rand -hex 32`.
2. `docker compose --profile outils build`
3. `docker compose run --rm migration`
4. `docker compose run --rm migration node dist/demonstration/semer.js`
5. `docker compose up -d --wait`, puis ouvrez http://localhost:8080

`docker compose down` arrête tout et garde les données ; `--volumes` les efface. `.github/workflows/livraison.yml` contrôle, construit, essaie et publie les images. Ses commandes ont été rejouées hors de GitHub ; le flux lui-même n'y a pas encore été exécuté.

## Mettre l'application en ligne

`compose.serveur.yaml` complète `compose.yaml` sur le serveur, et `exploitation/` contient les scripts de déploiement, de sauvegarde et de surveillance. La marche à suivre est dans `docs/exploitation.md` (chapitre 30). Essayée sur un serveur simulé, avec un certificat local.

## Lancer les pages

```bash
cd demos/chapitre-04
node serveur.mjs
```

Puis ouvrir http://localhost:4000

## Produire la maquette

```bash
cd maquette
npm ci
npm run style
```

Puis ouvrir `maquette/index.html`.

## Afficher le rapport du catalogue

```bash
cd catalogue
npm ci
npm run types
npm run rapport -- 2027-04-01
npm run demonstration
npm run page
```

La dernière commande sert la page sur http://localhost:4010

## Contrôler le code

`npm run controle` vérifie les types, l'analyse, la mise en forme et les tests.
`npm run test:couverture` affiche les parties exécutées par les tests.

## Contrôler l'interface React

```bash
cd interface
npm run controle
```

En développement, `/composants.html` présente tous les composants.

L'interface lit ses données dans `api/`. Son état du chapitre 26, relié à l'API simulée de `catalogue/`, est conservé dans `etapes/chapitre-26`.

## Interroger l'API simulée

Dans un terminal : `npm run api`. Dans un second : `npm run consultation`.

## Usage de l'IA

Les critères d'acceptation de la user story US7 ont été préparés avec un
assistant, puis corrigés et décidés par l'équipe. Aucun secret ni donnée
personnelle ne lui a été transmis.

Les tests de l'interface n'ont pas besoin de l'API :

```bash
npm run controle
npm run test:suivi
```

## Lancer l'API Express du chapitre 20

```bash
cd api-express
npm ci
npm run controle
npm start
```

Elle répond sur http://localhost:4020/api/formations. 

## Créer la base de données

PostgreSQL 19 ou 16, avec `psql` :

```bash
cd base
createdb -U postgres centre
psql -U postgres -d centre -f schema.sql
psql -U postgres -d centre -f donnees.sql
```

Les tests recréent une base `centre_essai` à chaque lancement :

```bash
npm ci
PG_ESSAI=postgres://postgres:motdepasse@localhost:5432/postgres npm run controle
```
