# Essais de l'application assemblée

Dix-neuf essais dans Chrome : neuf parcours et dix contrôles d'accessibilité.

Playwright 1.66.1 et axe 4.14, Chrome installé sur la machine. Testé avec Node.js 26 et PostgreSQL 19.

1. Exécutez `npm ci` à la racine de l'application.
2. Créez la base `centre_parcours` avec les options de tri données dans `../api/README.md`. **Elle est vidée à chaque lancement.**
3. Donnez son adresse dans `BASE_PARCOURS` si elle diffère de `postgres://postgres@localhost:5432/centre_parcours`.
4. Libérez les ports 4013 et 5174, puis lancez `npm test`.

Playwright applique les migrations, vide la base, charge les données de démonstration, démarre l'API et l'interface, puis les arrête.

- `npx playwright test inscription` : un seul fichier
- `npx playwright test --ui` : exécution pas à pas
- `npx playwright show-trace <trace.zip>` : relire un échec
- `npm run demos` : défauts volontaires du chapitre 28
- `ADRESSE=http://localhost:8080 npm test` : les mêmes essais contre une application déjà démarrée, avec des limites de fréquence relevées
- `npm run controle` : types, analyse, mise en forme et essais

`outils.ts` prépare des comptes et des sessions propres à chaque essai. Le parcours des compétences (US7) modifie les données de démonstration : il ne peut pas être répété sans relancer la série.
