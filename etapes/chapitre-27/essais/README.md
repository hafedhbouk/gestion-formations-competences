# Essais de l'application assemblée

Quatre parcours : catalogue, filtres, inscription puis annulation, deux onglets rechargés ensemble.

Playwright 1.66.1, Chrome installé sur la machine. Testé avec Node.js 26 et PostgreSQL 19.

1. Exécutez `npm ci` à la racine de l'application.
2. Créez la base `centre_parcours` avec les options de tri données dans `../api/README.md`.
3. Donnez son adresse dans `BASE_PARCOURS` si elle diffère de `postgres://postgres@localhost:5432/centre_parcours`.
4. Libérez les ports 4013 et 5174, puis lancez `npm test`.

Playwright applique les migrations, charge les données de démonstration, démarre l'API et l'interface, puis les arrête. `npm run types` contrôle les types.
