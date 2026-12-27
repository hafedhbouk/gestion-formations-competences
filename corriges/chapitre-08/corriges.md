# Corrigés du chapitre 8

Pour produire la feuille de cette page : `npm run corriges:08` depuis `maquette`.

## Exercice 1. Traduire une règle

| CSS du chapitre 5 | Classe |
|---|---|
| `padding: var(--espace-m)` (1 rem) | `p-4` |
| `border: 1px solid` et une couleur | `border border-slate-300` |
| `border-radius: 0.5rem` | `rounded-lg` |
| `background-color: #ffffff` | `bg-white` |
| `margin-block-end: 1rem` | `mb-4` (ou `mbe-4`) |
| `display: block; width: 100%` | `block w-full` |

La correspondance est exacte pour les dimensions. Les couleurs viennent de la palette de Tailwind et sont seulement proches des nôtres.

## Exercice 2. Un code écrit pour la version 3

| Classe de départ | Effet constaté avec la version 4.3.5 | Remplacement |
|---|---|---|
| `bg-opacity-10` | Aucun : le fond est entièrement noir | `bg-black/10` |
| `flex-shrink-0` | Fonctionne encore, bien que le guide de migration l'annonce retiré | `shrink-0` |
| `shadow-sm` | Une ombre plus forte qu'avant | `shadow-xs` |
| `rounded` | Fonctionne encore : 4 pixels, comme `rounded-sm` | `rounded-sm` |
| `focus:outline-none` et `ring` | Contour retiré, anneau de 1 pixel au lieu de 3 | `focus-visible:outline-3` |

Le code ne produit aucune erreur : seul le regard, ou une recherche dans la feuille produite, révèle les classes ignorées. L'outil axe ne signale pas non plus le texte noir sur fond noir. Ne vous fiez pas davantage à une liste de classes retirées : essayez-les.

## Exercice 3. Un thème choisi

Voir `theme.html`, `theme.js` et la variante déclarée dans `entree.css`. Dans l'application, on redéfinirait plutôt `dark`, afin de garder les classes déjà écrites. Il faudrait aussi conserver le choix et proposer « Comme le système ».

## Exercice 4. La fiche

Voir `fiche.html`. La grille de deux colonnes n'a pas d'équivalent dans l'échelle : une valeur entre crochets suffit, car elle ne sert qu'une fois. Les bordures des lignes sont posées sur `tbody` avec `[&_tr]:`, ce qui évite de les répéter. Si un deuxième tableau apparaît, une classe `tableau` dans la couche `components` devient préférable.
