# Corrigés du chapitre 18

Installez d'abord `application/etapes/chapitre-18/interface` avec `npm ci`. Lancez ensuite, dans ce dossier, `npm ci`, `npm run types`, puis `npm test`.

## 1. Prévoir les requêtes

Dans la version construite :

1. Ouverture du catalogue : `/api/formations`.
2. Première visite de la fiche : `/api/formations/f1` et `/api/formations/f1/sessions`.
3. Retour au catalogue avant une minute : aucune requête, la liste est encore fraîche.
4. Seconde visite de la fiche : seulement les sessions, qui sont périmées dès leur arrivée. Elles s'affichent pourtant aussitôt, car le cache les garde.

En développement, `StrictMode` monte chaque composant deux fois. La première demande est annulée, la seconde aboutit : l'onglet Réseau montre donc des paires.

## 2. Lire une adresse

- `/catalogue?domaine=donnees&q=sql` : catalogue, une formation.
- `/catalogue?domaine=cuisine` : catalogue complet, car le domaine inconnu est ignoré.
- `/formations/f1/inscription?session=s2` : aucune session choisie pour l'envoi. La session s2 est complète, son bouton est désactivé et `FormData` l'ignore.
- `/formations` : page introuvable. Le préfixe regroupe des routes, il n'est pas une page.

## 3. Trier par l'adresse

`src/tri.ts`. Le tri est une vue de la liste : il va dans l'adresse, pas dans la clé de requête, puisque les données demandées ne changent pas. Une valeur inconnue revient au tri par titre. `changerTri` copie les paramètres pour conserver la recherche en cours.

## 4. Arrêter une demande inutile

`src/SessionsAnnulables.tsx`. Le nettoyage annule la demande, et chaque réponse vérifie son propre signal. La clé remet l'état à zéro : sans elle, les sessions de l'ancienne formation resteraient affichées sous le nouveau titre pendant l'attente.

## 5. Préparer une page

`src/LienFormation.tsx`. `client.query` remplit le cache, et `staleTime` évite une seconde demande. Le focus compte autant que le survol, sinon seules les personnes qui utilisent une souris en profitent. Il ne faut pas tout préparer : une longue liste survolée enverrait beaucoup de demandes. `prefetchQuery`, souvent cité en ligne, est annoncé comme obsolète dans la version 5.108.10.

## 6. Annuler sans attendre

`src/annulation.ts`. L'annulation convient à une mise à jour immédiate : elle réussit presque toujours et son résultat est connu d'avance. L'inscription n'y convient pas : la dernière place peut être prise, et annoncer une réservation pour la retirer ensuite serait pire qu'une courte attente. En cas d'échec, l'ancienne liste revient ; l'écran doit aussi dire pourquoi. Dans tous les cas, on relit ensuite les données du serveur.
