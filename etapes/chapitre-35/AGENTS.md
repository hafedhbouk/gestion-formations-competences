# Règles pour les agents de code

Application de gestion des formations. Le besoin est décrit dans
`docs/cahier-des-charges.md` : règles R1 à R10, récits US1 à US12.

## Repères

- `contrats/` : schémas Zod partagés, à modifier avant l'API et l'interface.
- `api/` : NestJS et Prisma 8. Une règle métier va dans un service.
- `interface/` : React. Les appels à l'API passent par `src/api/`.
- `essais/` : parcours dans Chrome.
- Les autres dossiers appartiennent à des chapitres passés : ne pas y toucher.

## Commandes

- Installer : `npm ci`, à la racine.
- Après chaque modification : `npm run types`, puis `npm test`.
- Avant de terminer : `npm run controle` (demande PostgreSQL).

## Conventions

- Noms du métier en français, sans abréviation. Aucun `any`.
- Un jour est un texte `AAAA-MM-JJ`, jamais un objet `Date` avec une heure.
- Un refus métier lève `Refus`, avec un motif déclaré dans `contrats/`.
- Un changement de comportement commence par un test qui échoue.

## Interdits

- Lire ou modifier un fichier `.env`. Écrire un secret ou une donnée réelle.
- Modifier ou retirer un test pour le faire réussir.
- Ajouter une dépendance sans accord : l'écrire dans le compte rendu.
  Après accord, donner sa raison dans `docs/dependances.json`, puis
  lancer `npm run registre`.
- Modifier une migration déjà appliquée. Effacer des données.
- Envoyer (`git push`), publier ou déployer.

## Compte rendu

Terminer par : fichiers modifiés, commandes lancées et leur résultat,
points non vérifiés, questions ouvertes.
