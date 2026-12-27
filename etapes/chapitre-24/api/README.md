# API de l'application de référence

Code du livre « Développement Web Full Stack à l'ère de l'intelligence artificielle ». État : fin du chapitre 24 (les états des chapitres 22 et 23 sont conservés dans `../etapes`).

Versions testées le 26 décembre 2026 : NestJS 12.7.6, Prisma 8.0.1, PostgreSQL 19 et 16, TypeScript 6.0.3, Zod 4.6.7, Vitest 5.1.2, Node.js 26.

## Démarrer

Créez une base vide, copiez `.env.example` vers `.env`, donnez-y l'adresse de la base, puis :

| Commande | Effet |
|---|---|
| `npm ci` | Installe les versions exactes |
| `npx prisma db migrate` | Applique les migrations |
| `npm run semer` | Charge les données de démonstration, sans doublon |
| `npm run start:prod` | Démarre l'API compilée |

`JOURNAL_SQL=true` écrit dans le journal le texte des requêtes, sans leurs valeurs.

## Contrôler

| Commande | Effet |
|---|---|
| `npm test` | 7 tests unitaires |
| `npm run test:e2e` | 16 tests HTTP, sans base |
| `npm run test:base` | 19 tests sur PostgreSQL, dont 4 pour les corrigés du chapitre 24 |

`test:base` vide les tables de la base donnée par `BASE_ESSAIS`. Son nom doit se terminer par `_essais`.

## Changer le schéma

Modifiez `src/prisma/contract.prisma`, puis `npx prisma contract emit`, `npx prisma migration plan --name …`, relisez, et `npx prisma db migrate`.

Limite connue : l'inscription accepte l'identité envoyée par le client. Elle viendra du compte au chapitre 25.
