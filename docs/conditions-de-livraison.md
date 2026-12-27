# Conditions de livraison

Une version n'est livrée que si toutes les conditions bloquantes sont
remplies. Une réserve est acceptée par écrit, avec une date de retour.

## Bloquantes

| Condition | Preuve |
| --- | --- |
| Types, analyse, mise en forme et tests | `npm run controle` réussit |
| Dépendances livrées sans faille connue | `npm audit --omit=dev` |
| Paquets, licences et scripts d'installation décidés | `npm run registre -- --verifier` |
| Image de l'API sans faille grave corrigible | Trivy, dans la chaîne |
| Images essayées avant publication | les 24 essais, avec `ADRESSE` |
| Proposition de compétences évaluée (si un modèle est configuré) | `npm run evaluer -w api`, après tout changement de consigne ou de modèle |
| Règles métier R1 à R10 | tests de l'API sur PostgreSQL |
| Inscription au clavier et sur 320 px (Q2) | `accessibilite.spec.ts` |
| Aucun défaut d'accessibilité bloquant (Q1) | contrôles automatiques et parcours manuel |
| Modification relue par une autre personne | demande de tirage approuvée |
| Limites de fréquence sûres en production | variables relues sur le serveur |
| Sauvegarde restaurée (Q5) | `exploitation/essayer-restauration.sh`, sur le serveur |
| Service surveillé de l'extérieur | flux `surveillance.yml`, une alerte reçue |

## Réserves de la version du chapitre 35

| Réserve | Décision |
| --- | --- |
| Firefox et Safari non essayés | à lever avant l'ouverture au public |
| Lecteur d'écran non essayé | à lever avant l'ouverture au public |
| Failles connues d'outils de développement | ne sont pas livrées ; revoir à chaque mise à jour |
| Failles des paquets d'Alpine et de Caddy dans l'image de l'interface | signalées sans bloquer ; revoir à chaque version de Caddy |
| Certificat public et serveur réel non essayés | bloquent la mise en service |
| Flux non exécutés sur GitHub | bloquent la mise en service |
| Correction d'un nom mal écrit sur une attestation délivrée non décidée | bloque l'ouverture au public |
| Durées de conservation et effacement d'un compte non décidés | bloquent l'ouverture au public |
