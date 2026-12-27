# Corrigés du chapitre 29

- Exercice 2, seconde copie, à la racine de l'application :

  ```bash
  export PORT_PUBLIC=8081
  docker compose -p recette run --rm migration
  docker compose -p recette up -d --wait
  docker compose -p recette down --volumes   # pour tout effacer
  ```

- Exercice 3 : `veille.yml`, à placer dans `.github/workflows`.
- Exercice 4 : `accueil.yml`. `demos/chapitre-29/etiquette.a-corriger.yml` est l'original.

Les deux flux ont été vérifiés avec actionlint et zizmor, sans exécution sur GitHub.
