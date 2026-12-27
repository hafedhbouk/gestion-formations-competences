# La recherche dans les documents : mesures

Mesures du 27 décembre 2026, sur quatre cœurs et sans carte graphique :
`ai/granite-embedding-multilingual:278M-F16` et `ai/qwen2.5:7B-Q4_K_M`
(Apache 2.0), servis par `llama-server` ; PostgreSQL 19, pgvector 1.0.0 ;
température 0, un essai par question. Le document du partenaire, piégé, a été
indexé volontairement avec l'option `--relu`.

- `reponses/reglage-1-verdict-d-abord.txt` : première version du schéma.
- `reponses/reglage-2-extraits-d-abord.txt`, puis `controle-2-…` : version
  de l'application. Les échecs sont ceux du critère automatique.
- `reponses/recherche-*.txt`, `comparaison-*.txt` : recherche seule.
- `reponses/trois-essais.txt` : un document réservé, puis deux injections.
- `comparer.ts` : vecteurs, texte intégral et fusion.
- `demander.ts` : poser une question avec un rôle.
- `volume/volume.sql` : durée avec et sans index, sur des vecteurs au hasard.

Les durées dépendent de la machine. D'autres versions des modèles peuvent
donner d'autres réponses.
