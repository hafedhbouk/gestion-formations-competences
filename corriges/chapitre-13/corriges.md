# Corrigés du chapitre 13

Le code se trouve dans `solutions.ts`. Installez d'abord les dépendances du dossier `catalogue`, puis lancez depuis celui-ci :

```bash
npx tsc -p ../corriges/chapitre-13
node ../corriges/chapitre-13/verifier.ts
```

`verifier.ts` démarre lui-même l'API simulée et essaie aussi le client du chapitre.

## Exercice 1. Prévoir l'ordre

Chaque `await` place la suite de la fonction dans la file des microtâches. Deux fonctions qui attendent s'exécutent donc par morceaux alternés. Les minuteries passent après toutes ces reprises, dans l'ordre de leur échéance.

## Exercice 2. Importer un catalogue

Les quatre situations sont prévisibles : une personne a choisi un mauvais fichier. Nous les renvoyons comme valeurs. Un droit de lecture refusé ou un disque en panne repart en exception.

## Exercice 3. Un échec partiel

`Promise.allSettled` garde l'ordre des demandes ; l'indice relie donc chaque réponse à sa formation. L'écran pourra nommer ce qui manque.

## Exercice 4. Réessayer avec mesure

Nous réessayons après une panne du réseau, un délai dépassé ou un code 503. Un code 404 ou un format incorrect donnerait la même réponse. La pause double à chaque essai, pour ne pas charger un serveur en difficulté. N'appliquez pas cette fonction à un `POST` sans protection contre les doublons.

## Exercice 5. Une recherche pendant la saisie

Chaque appel annule le précédent, puis vérifie en fin de course qu'il n'a pas été annulé lui-même. Cette seconde vérification est nécessaire si l'opération ignore le signal. Une attente de quelques dixièmes de seconde avant l'envoi réduirait encore le nombre de requêtes.
