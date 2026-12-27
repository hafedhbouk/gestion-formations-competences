# Corrigés du chapitre 16

Lancez `npm ci`, `npm run types`, puis `npm test`.

## 1. Prévoir l'affichage

Le premier bouton affiche 9 : les deux appels calculent `10 - 1`. Le deuxième affiche 7 : la première instruction demande 9, puis les deux fonctions reçoivent 9 et 8. Le troisième affiche 5 : la dernière instruction remplace tout ce qui précède. Dans les trois cas, `console.log` écrit 10, car il lit la valeur de l'affichage en cours.

## 2. Trier les formations

`src/tri.ts`. Seul le choix du tri est un état. La liste triée se calcule à partir de la liste filtrée. `toSorted` renvoie une copie ; `sort` aurait modifié les données reçues en props. À durée égale, le titre départage les formations, ce qui rend l'ordre prévisible.

## 3. Un hook réutilisable

`src/usePersistant.ts`. Le garde est nécessaire : le stockage peut contenir la valeur d'une ancienne version ou un texte modifié à la main. La fonction donnée à `useState` n'est appelée qu'au premier affichage. Limite : ce hook n'écoute pas les autres onglets, contrairement à `FournisseurSuivies`.

## 4. Gérer des compétences

`src/competences.ts` et `src/GestionCompetences.tsx`. Les règles sont dans le réducteur : pas de libellé vide, pas de doublon, pas de retrait d'une compétence validée. On les teste sans afficher l'écran. L'identifiant est créé dans l'événement et non dans le réducteur, qui doit rester pur.

## 5. Ne pas perdre le focus

`src/ListeSuivies.tsx`. Le bouton utilisé disparaît avec sa ligne ; le navigateur replace alors le focus au début du document. On le déplace donc avant le retrait : vers la formation suivante, sinon la précédente, sinon le titre de la liste. `tabIndex={-1}` permet au titre de recevoir le focus sans l'ajouter au parcours du clavier.

## 6. Comparer des formations

`src/Comparateur.tsx`. L'état ne contient que des identifiants. Copier les formations créerait une seconde version des données, qui pourrait devenir fausse. Dans l'application, cet état irait dans la page : la grille le modifie et le tableau l'affiche. Si une autre page devait montrer la comparaison, il faudrait un contexte ou, mieux, l'adresse de la page (chapitre 18). Une formation masquée par un filtre reste dans la comparaison : c'est un choix, à confirmer avec le centre.
