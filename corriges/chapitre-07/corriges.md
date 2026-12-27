# Corrigés du chapitre 7

## Exercice 1. Huit défauts, deux alertes

L'outil axe signale deux défauts : le contraste de la note (2,5 pour 4,5 demandés) et les valeurs positives de `tabindex`. Les six autres se trouvent à la main.

| Défaut | Correction |
|---|---|
| Texte gris trop clair | `#52606d` |
| `tabindex="1"` et `"2"` : l'ordre du clavier contredit celui de la page | Retirer les attributs |
| Aucun contour de focus | `:focus-visible` avec un contour |
| `div` cliquable : ni focus, ni rôle, ni touche Entrée | `button` |
| Lien « cliquez ici » | Un texte qui dit où il mène |
| Titre de document « Page » | Un titre propre à la page |
| Texte de remplacement « image1 » | Décrire ce que montre l'image |
| Réponse affichée sans être annoncée | `role="status"` |

## Exercice 2. Un indicateur d'attente

Voir `attente.html` et `attente.css`. L'animation est ajoutée seulement lorsque la personne n'a pas demandé moins de mouvement. Le texte « Recherche en cours. » porte l'information ; le cercle immobile reste une simple décoration.

## Exercice 3. Une correction à la fois

Mesures obtenues avec Lighthouse 13.9.1, sur notre machine. Les vôtres seront différentes ; comparez les écarts.

| Version | Note | FCP | LCP | CLS |
|---|---|---|---|---|
| Départ | 73 | 2,1 s | 10,4 s | 0,023 |
| Image adaptée seule | 97 | 2,2 s | 2,2 s | 0,023 |
| `defer` seul | 52 | 0,8 s | 10,3 s | 0,023 |
| Places réservées seules | 73 | 2,2 s | 10,4 s | 0 |
| Toutes, avec le script réécrit | 100 | 0,8 s | 0,9 s | 0 |

Avec `defer` seul, le texte apparaît bien plus tôt, mais la note baisse. Le calcul de 300 millisecondes se déroule désormais après le premier affichage, et Lighthouse compte ce blocage. La correction complète le supprime.

## Exercice 4. Auditer le tableau de bord

Lighthouse signale une description absente et l'erreur de l'icône ; axe ne trouve rien. Au clavier, la zone du tableau reçoit le focus et défile avec les flèches. Restent à examiner par une personne : l'ordre des informations, la clarté de « À traiter », et la manière dont un lecteur d'écran annonce les quatre indicateurs. Un bon rapport écrit aussi ce qui n'a pas été contrôlé.
