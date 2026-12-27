# Essais du chapitre 33

- `demandes/`, `besoins.txt`, `proposer.ts` : une route de recherche demandée
  quatre fois et des paquets demandés pour huit besoins.
- `reponses/` : réponses de Qwen2.5 7B (`ai/qwen2.5:7B-Q4_K_M`), obtenues le
  27 décembre 2026 à la température 0,7, sans retouche.
- `route-generee.ts` : la réponse `route-1` avec une connexion à la base.
  Elle publie les empreintes de mots de passe : ne l'employez pas.
- `route-relue.ts` et `route-relue.test.ts` : la même route relue.
  `BASE_DEMO` désigne une base jetable, dont la table `personnes` est
  supprimée puis recréée.
- `masquer.ts` : masquer un texte avant de l'envoyer, et la limite du procédé.
- `permissions/` : `settings.json` à copier dans `.claude/` (non essayé ici)
  et `enfermer.sh`, qui lance une commande dans un conteneur (essayé).
