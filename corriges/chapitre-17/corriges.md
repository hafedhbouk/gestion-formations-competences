# Corrigés du chapitre 17

Installez d'abord `application/etapes/chapitre-17/interface` avec `npm ci`. Lancez ensuite, dans ce dossier, `npm ci`, `npm run types`, puis `npm test`.

## 1. Prévoir les erreurs

- `1e2` est accepté et devient 100, car `Number` lit la notation scientifique. Pour n'admettre que des chiffres, contrôlez le texte avec une expression régulière avant de le convertir.
- Une espace devient 0. Le message est « Prévoyez au moins une place. »
- Le 10 janvier est refusé : la règle demande un jour postérieur à la date du jour.
- Une fin égale au début est acceptée. La session dure un jour.

## 2. Un téléphone facultatif

`src/telephone.ts`. Le schéma retire les séparateurs, transforme un texte vide en `undefined`, puis contrôle le numéro. `optional()` employé seul ne suffirait pas : un champ vide envoie un texte vide, et non une valeur absente. L'entrée est de type `string`, la sortie de type `string | undefined`.

## 3. Plusieurs cases à cocher

`src/ChoixCompetences.tsx`. `Object.fromEntries` ne garde que la dernière case cochée, comme le montre `npm run pieges` dans `demos/chapitre-17`. `getAll` renvoie toutes les valeurs. Le schéma vérifie ensuite leur nombre, et que chacune fait partie de la liste proposée. Le groupe est un `fieldset` : c'est lui que l'erreur décrit, et non une case en particulier.

## 4. Choisir le moment

`src/CorrectionProgressive.tsx`. Règle proposée : rien n'est signalé avant le premier envoi. Ensuite, un champ en erreur est vérifié de nouveau quand la personne le quitte. La personne pressée voit sa correction reconnue sans renvoyer le formulaire. La personne qui utilise un lecteur d'écran n'est pas interrompue pendant la frappe. D'autres règles se défendent, à condition de ne pas signaler une saisie à peine commencée.

Le test « projet » vérifie en plus que deux envois rapprochés du formulaire d'inscription ne produisent qu'une demande.
