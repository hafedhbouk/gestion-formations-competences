# Corrigés du chapitre 15

Installez d'abord les dépendances de `etapes/chapitre-15/interface/`, puis lancez ici `npm ci`, `npm run types` et `npm test`.

## 1. Convertir du HTML

`src/Avis.tsx`. `for` devient `htmlFor`, `class` devient `className`, `maxlength` devient `maxLength`. `style` reçoit un objet : une paire d'accolades pour l'expression, une autre pour l'objet. Les balises `br` et `img` sont fermées, le commentaire passe entre accolades, et un fragment réunit les trois éléments.

## 2. Afficher les places

`src/PlacesRestantes.tsx`. Le composant reçoit un nombre et non un texte déjà composé : il garde ainsi l'accord et la couleur au même endroit. Le texte « Complète » suffit à comprendre l'état sans la couleur. `places <= 0` accepte aussi une session en dépassement, si un responsable a ajouté une personne.

## 3. Convertir l'accueil

`src/PageAccueil.tsx`. Sur l'accueil, les cartes sont placées sous un titre de niveau 2. Leur propre titre doit donc être de niveau 3, sans changer d'aspect. Une variable qui commence par une majuscule peut contenir le nom d'une balise : `Titre` vaut `'h2'` ou `'h3'`. Le type interdit toute autre valeur.

## 4. Des props liées entre elles

`src/EtatSession.tsx`. Avec trois props facultatives, `<EtatSession etat="annulee" />` serait accepté sans motif. L'union discriminée du chapitre 11 l'interdit : chaque état impose ses propres props.

## 5. L'écran du responsable

`src/PageSessions.tsx`, un découpage possible :

- `PageSessions` : reçoit la liste et calcule les totaux
  - `Gabarit`, `Bouton` : composants existants
  - `Indicateur` : un nom et une valeur
  - `Ligne` : une session
    - `Remplissage` : inscrits et capacité
    - `Etiquette`

Les totaux ne sont pas des props. Transmis séparément, ils pourraient contredire le tableau. La maquette du chapitre 9 en donne l'exemple contraire : ses nombres étaient écrits à la main. `Remplissage` ne reçoit que deux nombres, ce qui permettrait de le reprendre ailleurs. `Ligne` et `Indicateur` ne servent qu'ici ; ils restent dans le même fichier.
