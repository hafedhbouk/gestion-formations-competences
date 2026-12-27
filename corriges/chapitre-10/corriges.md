# Corrigés du chapitre 10

Le code se trouve dans `solutions.js` et `statistiques.js`. Pour le vérifier : `node verifier.js` depuis ce dossier.

## Exercice 1. Prévoir avant d'exécuter

| Expression | Résultat | Explication |
|---|---|---|
| `'7' + 7` | `'77'` | Une chaîne est présente : `+` assemble des textes |
| `'7' * 7` | `49` | `*` ne concerne que les nombres : la chaîne est convertie |
| `0 \|\| 12` | `12` | Zéro compte comme faux |
| `0 ?? 12` | `0` | Zéro n'est pas une absence |
| `[] === []` | `false` | Deux tableaux distincts, donc deux références |
| `typeof []` | `'object'` | Employer `Array.isArray` pour reconnaître un tableau |

## Exercice 2. Le taux de remplissage

Une division de zéro par zéro donne `NaN`. Nous renvoyons 0, facile à afficher. Ce choix a un défaut : il masque une donnée contraire à la règle R5. Renvoyer `undefined` la rend visible, mais l'appelant doit alors traiter ce cas. Le chapitre 13 ajoutera une troisième possibilité, signaler une erreur.

## Exercice 3. Les titres par domaine

`Object.groupBy` regroupe les formations. `Object.entries` transforme l'objet en paires, `map` ne garde que les titres triés et `Object.fromEntries` reconstruit un objet.

## Exercice 4. Une annulation

Le catalogue, la formation et la session sont recopiés. La condition `inscrits > 0` empêche un nombre négatif. `verifier.js` lit l'original après l'appel : il contient toujours 7 inscrits.

Un identifiant inconnu ne provoque aucune erreur. Dans l'application, il faudra le signaler.

## Exercice 5. Limiter les essais

`essais` et `maximum` restent accessibles à la fonction renvoyée. Deux limiteurs créés séparément ont chacun leur compte.

## Exercice 6. Les chiffres du responsable

`flatMap` réunit toutes les sessions en une seule liste. Le taux global divise le total des inscrits par le total des places. Une moyenne des taux de chaque session donnerait un autre résultat, car une petite session y pèserait autant qu'une grande. Au 1er avril 2027, on obtient 6 sessions, 4 ouvertes, 25 places et 62 %. Avec un catalogue vide, tout vaut 0 et la liste est vide.
