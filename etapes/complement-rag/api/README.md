# API de l'application de référence

Code du livre « Développement Web Full Stack à l'ère de l'intelligence artificielle ». État : complément en ligne « La recherche dans les documents », construit sur la fin du chapitre 35.

Versions testées les 26 et 27 décembre 2026 : NestJS 12.7.6, @nestjs/jwt 12.0.6, @nestjs/throttler 6.8.0, Prisma 8.0.1, PostgreSQL 19 avec pgvector 1.0.0, TypeScript 6.0.3, Zod 4.6.7, Vitest 5.1.2, Node.js 26.

## Démarrer

Créez une base vide qui classe les textes selon les usages du français :

```bash
createdb -U postgres --template=template0 \
  --locale-provider=icu --icu-locale=fr centre
```

Copiez `.env.example` vers `.env`, donnez-y l'adresse de la base et un `JETON_SECRET` produit au hasard, puis exécutez `npm ci` **à la racine de l'application** : l'API est un espace de travail et utilise le paquet `../contrats`. Depuis `api/` :

| Commande | Effet |
|---|---|
| `npx prisma db migrate` | Applique les migrations |
| `npm run semer` | Charge les données de démonstration, sans doublon |
| `npm run start:prod` | Démarre l'API compilée |

`REQUETES_PAR_MINUTE` (100) et `CONNEXIONS_PAR_MINUTE` (5) limitent la fréquence des demandes d'une même adresse. Ne les augmentez que pour des essais.

Pour la proposition de compétences, `MODELE_URL` désigne un service compatible avec `/chat/completions`, par exemple `http://localhost:12434/engines/v1` pour Docker Model Runner. `MODELE_NOM`, `MODELE_CLE`, `MODELE_DELAI_MS` (60 000) et `PROPOSITIONS_PAR_HEURE` (20) complètent le réglage. Sans adresse, l'API propose les compétences proches du catalogue. `npm run evaluer` confronte le modèle configuré aux dix cas de `src/visees/evaluation/cas.ts`.

Pour la recherche dans les documents, PostgreSQL doit disposer de l'extension `vector` (image `pgvector/pgvector:1.0.0-pg19`). `VECTEURS_URL` désigne un service compatible avec `/embeddings`. `VECTEURS_NOM`, `VECTEURS_CLE`, `VECTEURS_DELAI_MS` (10 000), `VECTEURS_DISTANCE_MAX` (0,43) et `QUESTIONS_PAR_HEURE` (30) complètent le réglage. `npm run indexer` lit `documents/*.md` et remplace les passages. `npm run evaluer:documents` mesure la recherche ; ajoutez `-- redaction` pour les réponses, `-- controle` pour l'autre jeu de questions.

`npm run semer -- --vider` efface la base avant de charger les données ; il n'accepte que les bases `_essais` et `_parcours`.

`JOURNAL_SQL=true` écrit dans le journal le texte des requêtes, sans leurs valeurs.

## Contrôler

| Commande | Effet |
|---|---|
| `npm test` | 54 tests unitaires |
| `npm run test:e2e` | 26 tests HTTP, sans base |
| `npm run test:base` | 214 tests sur PostgreSQL |

`test:base` vide les tables de la base donnée par `BASE_ESSAIS`. Son nom doit se terminer par `_essais`. Créez-la avec les mêmes options de tri.

Les parcours dans un navigateur sont dans `../essais`.

## Changer le schéma

Modifiez `src/prisma/contract.prisma`, puis `npx prisma contract emit`, `npx prisma migration plan --name …`, relisez, et `npx prisma db migrate`.

## Comptes et accès

Toute route est fermée par défaut : `@Publique()` l'ouvre, `@Reservee('responsable')` la limite à un rôle. Les comptes de démonstration (`a1@centre.example`, `u1@centre.example`…) partagent le mot de passe écrit dans `src/demonstration/donnees.ts`. Ne les chargez jamais sur un vrai serveur.

Limites connues : pas de second facteur, de mot de passe oublié ni de contrôle des mots de passe divulgués ; la création de compte révèle une adresse déjà utilisée ; un rôle retiré reste actif jusqu'à dix minutes ; la limitation des requêtes vit en mémoire et ne tient pas compte d'un serveur intermédiaire.
