# Audit des pages de la partie II

- Date : 26 décembre 2026
- Pages : accueil, catalogue, fiche, inscription
- Outils : Chrome 159, Lighthouse 13.9.1 (téléphone simulé), axe-core, clavier
- Adresse : serveur local de `demos/chapitre-04`

## Mesures

| Mesure | Avant | Après |
|---|---|---|
| Performances (Lighthouse) | 100 | 100 |
| Accessibilité (Lighthouse) | 100 | 100 |
| Bonnes pratiques (Lighthouse) | 96 | 100 |
| SEO (Lighthouse) | 100 | 100 |
| Défauts trouvés par axe-core | 0 | 0 |

Les quatre pages obtiennent les mêmes notes.

## Constats

| N° | Constat | Trouvé par | Décision |
|---|---|---|---|
| 1 | Icône du site absente, erreur 404 dans la console | Lighthouse | Corrigé |
| 2 | Aucun moyen d'éviter la navigation au clavier | Clavier | Corrigé |
| 3 | Liens de navigation hauts de 20 pixels | Mesure | Corrigé : 34 pixels |
| 4 | Boutons radio de 13 pixels | Mesure | Corrigé : 24 pixels |
| 5 | Contour du lien d'évitement peu visible sur le fond bleu | Regard | Corrigé |
| 6 | Pages envoyées sans compression ni durée de cache | Lighthouse | Reporté au déploiement |
| 7 | Les erreurs du serveur s'affichent hors du formulaire | Clavier | Reporté au chapitre des formulaires React |

## Contrôles non réalisés

- Firefox et Safari
- Lecteur d'écran (NVDA, VoiceOver)
- Téléphone réel
- Essai avec des personnes en situation de handicap

La conformité au niveau AA ne peut pas être déclarée tant que ces contrôles manquent.
