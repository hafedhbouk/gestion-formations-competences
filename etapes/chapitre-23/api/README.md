# API, état conservé de la fin du chapitre 23

Code du livre « Développement Web Full Stack à l'ère de l'intelligence artificielle ». État : fin du chapitre 23 (celui du chapitre 22 est conservé dans `../etapes/chapitre-22/api`).

Versions testées le 26 décembre 2026 : NestJS 12.7.6, @nestjs/swagger 12.2.0, TypeScript 6.0.3, Zod 4.6.7, Vitest 5.1.2. Node.js 22.22.3, 24.15, 26 ou une version suivante de ces branches.

| Commande | Effet |
|---|---|
| `npm ci` | Installe les versions exactes |
| `npm run build` | Compile |
| `npm test` | 3 tests unitaires |
| `npm run test:e2e` | 16 tests HTTP et de documentation |
| `npm run test:corriges` | 11 tests des corrigés du chapitre 23 |
| `DONNEES_DEMONSTRATION=true npm run start:prod` | Démarre avec deux formations et deux sessions d'exemple |

La documentation interactive se trouve à l'adresse `/api/documentation`, le document OpenAPI à `/api/openapi.json`.
