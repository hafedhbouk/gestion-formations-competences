# Comparer trois consignes

`consignes/courte.txt` et `consignes/regles.txt` se comparent à la consigne de
l'application (`api/src/visees/consigne.ts`). `reponses/` conserve la sortie
complète de chaque évaluation.

Mesures du 27 décembre 2026 : modèle `ai/qwen2.5:7B-Q4_K_M` (licence
Apache 2.0), servi par `llama-server` sur quatre cœurs, sans carte graphique,
température 0, un essai par consigne et par cas. D'autres tâches occupaient
la machine : les durées notées ne sont pas une mesure de vitesse.

Pour refaire l'essai, depuis la racine, avec un service compatible :

```bash
export MODELE_URL=http://localhost:12434/engines/v1
npm run evaluer -w api
npm run evaluer -w api -- ../demos/chapitre-34/consignes/regles.txt
npm run evaluer -w api -- ../demos/chapitre-34/consignes/courte.txt
```
