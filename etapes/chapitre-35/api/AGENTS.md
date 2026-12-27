# API : règles propres à ce dossier

Suivre d'abord les règles de la racine, `../AGENTS.md`.

- Les imports relatifs se terminent par `.js` ; `__dirname` n'existe pas.
- Une règle métier pure va dans `regles.ts`, avec son test à côté. Le verrou,
  les tris et les comptages se testent sur PostgreSQL, dans `test/base/`.
- Une opération qui change les places verrouille d'abord la session.
- Après `src/prisma/contract.prisma` : `npx prisma contract emit`, puis
  `npx prisma migration plan --name …`. Relire la migration avant tout.
- NestJS 12 et Prisma 8 sont récents : vérifier une méthode dans les types
  installés avant de l'employer.
