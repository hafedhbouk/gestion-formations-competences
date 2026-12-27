# Corrigés du chapitre 6

## Exercice 1. Partager une ligne

L'élément fixe et les deux écarts retirent 240 + 2 × 20 = 280 pixels. Il reste 620 pixels à partager en 1 + 3 = 4 parts de 155. Les éléments mesurent 240, 155 et 465 pixels.

## Exercice 2. Compter les colonnes

Une colonne demande au moins 15 rem, soit 240 pixels. Quatre colonnes et trois écarts demanderaient 4 × 240 + 3 × 16 = 1 008 pixels : c'est trop. La grille en crée trois, de (1 000 − 2 × 16) ÷ 3 = 322,7 pixels.

Avec deux cartes et `auto-fill`, la troisième colonne reste vide et les cartes gardent 322,7 pixels. Avec `auto-fit`, elles se partagent la largeur : (1 000 − 16) ÷ 2 = 492 pixels.

## Exercice 3. Formations à la une

Voir `une.html` et `une.css`. Dans le plan large, le nom `principale` est répété sur deux lignes : la zone les occupe toutes les deux. L'ordre du HTML reste celui de la lecture.

## Exercice 4. Trois débordements

Les fichiers `avant` et `apres` ont le même HTML, à l'exception du titre et de la feuille appelée. Trois règles débordent à 320 pixels :

1. `.encadre` impose 600 pixels. `max-width` accepte une largeur plus petite.
2. L'adresse du bandeau n'offre aucune coupure et l'élément souple refuse de descendre sous cette largeur. `min-width: 0` et `overflow-wrap: anywhere` le permettent ; `flex-wrap: wrap` évite de serrer les deux textes.
3. La colonne exige 24 rem, soit 384 pixels. `min(100%, 24rem)` la limite à la place disponible.

Masquer le défaut avec `overflow-x: hidden` sur `body` rendrait une partie du texte inaccessible.

## Exercice 5. Des lignes communes

Voir `lignes.css`, à charger après `style.css`. L'emplacement et la carte transmettent tous deux les lignes, car `subgrid` ne reprend que la grille du parent direct. Chaque emplacement couvre trois lignes : titre, texte, étiquette.

La requête de conteneur doit être retirée du catalogue. Avec `container-type: inline-size`, l'élément est isolé de l'extérieur et ne peut plus partager ses lignes. Sur l'accueil, les cartes gardent leur disposition horizontale.

## Exercice 6. Le tableau de bord

Voir `tableau-de-bord.html` et `tableau-de-bord.css`. Une solution possible :

- les quatre indicateurs forment une grille `auto-fit`, car ils sont peu nombreux et doivent occuper toute la ligne ;
- les deux panneaux passent côte à côte à 60 rem, avec une colonne fixe pour les alertes ;
- le tableau garde ses colonnes et défile dans sa propre zone, que l'on atteint au clavier grâce à `tabindex="0"`. Le reste de la page ne défile pas horizontalement. Le critère 1.4.10 admet cette exception pour un tableau.
