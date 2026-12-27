# Corrigés du chapitre 5

## Exercice 1. Prévoir la cascade

| Sélecteur | Spécificité |
|---|---|
| `a` | 0, 0, 1 |
| `.pied a` | 0, 1, 1 |
| `.lien.discret` | 0, 2, 0 |
| `.pied a:hover` | 0, 2, 1 |
| `#aide` | 1, 0, 0 |

Le sélecteur `#aide` gagne, même au survol. C'est le défaut des identifiants dans une feuille de style : l'effet de survol paraît ne pas fonctionner. Sans la règle `#aide`, `.pied a:hover` gagnerait au survol et `.lien.discret` le reste du temps.

## Exercice 2. Calculer une boîte

Avec 1 rem = 16 pixels, la carte demande 320 pixels, une marge intérieure de 16 et une bordure de 1 de chaque côté.

- `content-box` : 320 + 2 × 16 + 2 × 1 = 354 pixels à l'écran.
- `border-box` : 320 pixels à l'écran, dont 286 pour le contenu.

La marge extérieure ajoute 2 × 32 = 64 pixels dans la page : 418 dans le premier cas, 384 dans le second.

## Exercice 3. Trois étiquettes de niveau

Voir `niveaux.html` et `niveaux.css`. Les variantes ne redéfinissent que deux variables. Contrastes calculés : 7,0 pour « Débutant », 7,41 pour « Intermédiaire » et 7,87 pour « Avancé ». Le niveau est écrit : l'étiquette reste compréhensible sans la couleur.

## Exercice 4. Supprimer un `!important`

Dans `avant.html`, la règle `#contenu a` a pour spécificité 1, 0, 1. Elle désigne aussi le bouton, qui est un lien, et l'emporte sur `.bouton`. Le `!important` contournait ce sélecteur trop fort. Dans `apres.html`, la couleur des liens passe dans la couche `base` avec un sélecteur simple, et le bouton dans `composants`. Le résultat est identique, sans exception.

## Exercice 5. Un thème sombre

Dans notre charte, `--couleur-principale` a deux rôles : couleur des liens, qui doit être claire sur un fond sombre, et fond de l'en-tête et des boutons, dont le texte est écrit en blanc fixe. Éclaircir cette variable rend donc le texte des boutons illisible. Il faut séparer les rôles : `--couleur-entete` pour le fond de l'en-tête, `--couleur-sur-principale` pour le texte des boutons.

La feuille `sombre.css` applique cette correction. Contrastes calculés en mode sombre :

| Emploi | Rapport |
|---|---|
| Texte sur le fond | 11,89 |
| Lien sur le fond | 8,08 |
| Texte du bouton | 8,02 |
| Contour d'un champ | 5,14 |
| Texte de l'en-tête | 8,66 |

`color-scheme` prévient le navigateur que la page accepte les deux modes ; il adapte alors ses propres éléments, comme les barres de défilement.
