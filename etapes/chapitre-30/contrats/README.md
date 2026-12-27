# Contrats partagés

Schémas Zod de ce qui passe entre `../api` et `../interface`, et les types qui en sont tirés. Un fichier par sujet, importé par son nom : `@centre/contrats/session`.

Ce paquet ne contient ni règle qui dépend de la base, ni code de NestJS ou de React. Tout ce qui s'y trouve peut être lu dans le navigateur : n'y écrivez aucun secret.

Node.js 26 lit ces fichiers TypeScript sans compilation. N'employez donc que des types effaçables ; `npm run types` le contrôle.
