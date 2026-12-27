# Corrigés du chapitre 9

Pour produire la feuille : `npm run corriges:09` depuis `maquette`.

## Exercice 1. Une session reportée

La variante `etiquette-reportee` se trouve dans `entree.css`. Son contour en tirets la distingue sans couleur, et le mot « reportée » porte l'information. Dans le projet, elle irait dans `composants.css`.

## Exercice 2. La charte d'un partenaire

Voir `partenaire.css` et `partenaire.html`. Seuls quelques jetons changent ; aucun composant n'est modifié.

| Paire | Clair | Sombre |
|---|---|---|
| Texte de l'en-tête | 9,11 | 9,11 |
| Lien sur le fond ou la carte | 8,49 | 8,06 |
| Texte du bouton principal | 9,11 | 8,03 |
| Erreur sur une carte | 7,82 | 8,4 |

Le jeton `succes` est vert lui aussi. Une étiquette « Ouverte » se confond alors avec les liens : c'est une limite à signaler au partenaire, et une raison de plus d'écrire l'état en toutes lettres.

## Exercice 3. L'écran du formateur

Voir `formateur.html`. Questions à poser avant d'écrire :

- Que voit-on avant la fin de la session ? Les critères de US7 refusent la validation. L'écran montre donc la liste des personnes, sans cases à cocher, avec une phrase qui l'explique.
- Que montre-t-on pour une inscription annulée ? Notre page garde la personne et indique pourquoi rien ne peut être validé. On pourrait aussi la retirer de la liste ; le centre doit choisir.
- Peut-on corriger une erreur ? Oui, le formateur retire sa validation. Une case décochée convient, mais la page doit alors demander une confirmation.

Chaque personne forme un groupe `fieldset` avec son nom en légende. Un lecteur d'écran annonce ainsi à qui se rapporte chaque case.
