# Remplacer `presentation` par `description`, en trois livraisons

Trois modifications de `api/`, à appliquer l'une après l'autre depuis la racine
de l'application, sur une branche d'essai :

    git apply demos/chapitre-30/remplacer-une-colonne/1-etendre.patch

| Livraison | Migration | Commande sur le serveur |
| --- | --- | --- |
| 1. Étendre | ajoute `description`, facultative | `deployer.sh <version>` |
| 2. Basculer | copie les textes, rend `presentation` facultative | `deployer.sh <version>` |
| 3. Réduire | retire `presentation` | `deployer.sh <version> apres` |

`migration-basculer.ts` montre l'étape de copie, à lire à part. L'application
du livre garde sa colonne `presentation`.
