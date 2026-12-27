# Corrigés du chapitre 3

## Exercice 1. Deux intentions, deux commits

Avant le premier `git add`, `git status --short` affiche ` M README.md` et ` M docs/ressources-api.md`. Après `git add README.md`, la première ligne devient `M  README.md` : le `M` est passé dans la colonne de la zone de préparation. Le premier commit ne contient alors que ce fichier. Recommencez avec le second. `git commit -am` ne convient pas ici, car il aurait réuni les deux fichiers.

## Exercice 2. Une clé par poste

- La clé déposée est celle du fichier `.pub`.
- L'empreinte se compare à la page « GitHub's SSH key fingerprints » de la documentation. La recopier depuis un forum ou la demander à un assistant ne prouverait rien.
- En cas de vol, supprimez la clé dans les réglages de GitHub depuis un autre appareil, puis créez une clé sur le nouveau poste. La phrase de passe retarde l'attaquant ; elle ne remplace pas cette suppression.

## Exercice 3. Un conflit sur une règle

La première fusion avance simplement `main`. La seconde produit un conflit. Les deux textes se contredisent : la veille et une heure avant ne peuvent pas être vrais ensemble. Les réunir donnerait une règle inapplicable. Le choix appartient au centre, donc au responsable de formation, et non à la personne qui résout le conflit. `git merge --abort` rend le dossier propre en attendant sa réponse. Supprimez ensuite les deux branches ; pour que `main` retrouve la règle d'origine, annulez le premier changement avec `git revert`, qui crée un commit inverse.

## Exercice 4. Un secret dans l'historique

`git log --oneline -- .env` liste les commits qui touchent le fichier. `git show IDENTIFIANT:.env` affiche son contenu à ce moment.

Une marche à suivre possible :

1. Révoquer le secret auprès du service et en créer un nouveau.
2. Prévenir la personne responsable, avec l'heure et le dépôt concernés.
3. Consulter les journaux du service pour savoir si le secret a été utilisé.
4. Retirer le fichier du suivi et compléter `.gitignore`.
5. Décider avec l'équipe si une réécriture de l'historique est justifiée.

## Exercice 5. Contrôler votre propre assistant

Il n'existe pas de réponse unique, puisque chaque essai donne un autre texte. Voici des suppositions fréquentes à rechercher pour US9 :

- les inscriptions annulées sont-elles comptées dans le remplissage ?
- quelle période est affichée : les sessions à venir, un mois, une année ?
- le formateur peut-il voir ce remplissage, ou seulement le responsable ?
- à partir de quel seuil une session est-elle « presque complète », et qui l'a fixé ?

Un premier critère corrigé : « Étant donné une session de 12 places qui compte 9 inscriptions actives et 2 annulées, quand le responsable consulte le remplissage, alors la session affiche 9 places occupées sur 12. » La déclaration du README cite la user story concernée, le rôle de l'assistant et la personne qui a décidé.

## Exercice 6. Regrouper des commits

`git rebase -i HEAD~3` ouvre une liste de trois lignes commençant par `pick`. Laissez la première et remplacez `pick` par `fixup` sur les deux suivantes, puis enregistrez et fermez. Dans notre essai, trois commits « Étape 1 », « Étape 2 » et « Étape 3 » sont devenus un seul commit « Étape 1 », avec un nouvel identifiant.

L'identifiant dépend du contenu et du commit précédent : le commit regroupé est donc un autre commit. Si une collègue avait déjà reçu les trois anciens, son historique et le vôtre ne se correspondraient plus. Réécrivez seulement ce que vous n'avez pas partagé.
