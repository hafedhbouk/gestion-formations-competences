# Corrigés du chapitre 4

## Exercice 1. Une deuxième fiche

Une version possible se trouve dans `formation-nestjs.html`. Les identifiants des titres peuvent rester ceux de la première fiche, car un identifiant doit être unique dans une page, et non dans tout le site. Pensez à changer aussi `title` et la description. Dans la page d'accueil, placez le lien sur le titre de la carte.

## Exercice 2. Rédiger des textes alternatifs

- Logo qui ramène à l'accueil : `alt="Accueil"`, ou le nom du centre suivi de « accueil ». L'image est la seule partie du lien, le texte dit donc où il mène.
- Photo de salle en décor : `alt=""`.
- Graphique des inscriptions : un résumé, par exemple « Les inscriptions doublent entre janvier et mars », et les valeurs dans un tableau de la page.
- Icône devant « Sessions » : `alt=""`, car le mot est déjà écrit.

## Exercice 3. Réparer une page

La page `fautes.html` contient six défauts à corriger : pas de titre dans `head`, un `h3` après un `h1`, une image sans `alt`, un lien non fermé, une étiquette dont le `for` ne désigne aucun champ, un identifiant employé deux fois. Le lien non fermé provoque cinq messages à lui seul, car le navigateur place dans le lien l'étiquette et le champ qui suivent.

Le validateur ne dit pas que le champ se trouve hors d'un formulaire, ce qui est permis, mais inutile ici. La version corrigée est dans `fautes-corrigees.html`.

## Exercice 4. Ouvrir une session

Voir `nouvelle-session.html`. La règle R5 se traduit par `type="number"`, `min="1"`, `step="1"` et `required`. Le navigateur accepte pourtant une date passée et une salle qui n'existe pas. Il ne sait pas non plus si la personne a le rôle de responsable. Le serveur devra vérifier ces trois points.

## Exercice 5. Rechercher dans le catalogue

Voir `catalogue.html`. La recherche ne modifie rien : la méthode `GET` convient, et les critères figurent dans l'adresse, que l'on peut enregistrer ou partager. Aucun champ n'est obligatoire, puisqu'une recherche vide affiche tout. Le message sans résultat dit ce qui s'est passé et propose une suite. L'élément `search` signale une zone de recherche aux outils d'assistance.

Cette page est un document fixe : elle ne filtre pas encore. Le chapitre 16 ajoutera ce comportement.
