# Corrigés du chapitre 12

Le code se trouve dans `solutions.ts`. Installez d'abord les dépendances du dossier `catalogue`, puis lancez depuis celui-ci :

```bash
npx tsc -p ../corriges/chapitre-12
node ../corriges/chapitre-12/verifier.ts
```

`verifier.ts` essaie aussi le service d'inscription et ses refus.

## Exercice 1. Un plan de formation

L'invariant : le total des heures ne dépasse jamais le maximum. Le tableau est privé, et l'accesseur `formations` renvoie des copies. Le programme de vérification modifie une copie, puis constate que le total n'a pas changé.

## Exercice 2. Déduire des types

`Pick` donne la ligne, `Partial<Pick<…>>` les critères, et `Record<Domaine, number>` les nombres. Ce dernier type exige les quatre domaines, même ceux qui valent zéro.

## Exercice 3. Paginer

Nous ramenons le numéro à la page la plus proche, et une liste vide compte une page vide. Renvoyer une liste vide pour une page absente se défend aussi ; l'important est de le décider et de l'écrire. La taille doit être positive : la fonction ne le contrôle pas.

## Exercice 4. Trier par une colonne

`C extends keyof T` limite la clé aux propriétés de `T`. `trierPar(formations, 'prix')` est refusé par `tsc`.

## Exercice 5. Prévenir de plusieurs façons

`NotificateurMultiple` reçoit d'autres notificateurs et remplit le même contrat qu'eux. Le service ne voit aucune différence. Reste une question : que faire si le premier échoue ? Le chapitre 13 permettra d'y répondre.

## Exercice 6. Garder l'historique

`DepotInscriptionsHistorise` reçoit un dépôt, lui transmet chaque appel et note les versions. La composition fonctionnera aussi avec un dépôt PostgreSQL. Un héritage de `DepotInscriptionsMemoire` aurait lié l'historique au stockage en mémoire.
