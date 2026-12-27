# Corrigés du chapitre 20

Installez d'abord `application/api-express` avec `npm ci`. Lancez ensuite, dans ce dossier, `npm ci`, `npm run types`, puis `npm test`.

## 1. Prévoir la chaîne

Pour `/formations` : A, B, puis la route. C n'est jamais atteint, car la route a répondu. Pour `/cuisine` : A, B, C, puis la réponse 404. Lancez `npm run ordre` dans `demos/chapitre-20` pour comparer.

Déclaré après les routes, le journal n'écrirait plus que les adresses inconnues. Les demandes réussies, et celles qui échouent par une exception, n'y figureraient pas.

## 2. Chercher un titre

`src/recherche.ts`. La route vérifie la forme : un texte, sans espaces inutiles, de 100 caractères au plus. La recherche elle-même appartient au service, représenté ici par la fonction `rechercher`. `normalize('NFD')` sépare les lettres de leurs accents, que l'expression régulière retire ensuite.

La limite est un choix : nos titres font moins de 50 caractères. Sans limite, chacun peut nous faire traiter un texte très long sur le fil unique.

## 3. Numéroter les demandes

`src/numero.ts`. Le numéro est placé dans `reponse.locals`, que les middlewares suivants peuvent lire, et dans l'en-tête `X-Request-Id`. Déclarez-le en premier. Le journal et le traitement des erreurs l'ajoutent ensuite à leurs lignes. La personne communique ce numéro, et une recherche dans le journal donne la cause, sans que la réponse ne l'ait révélée.

## 4. Assembler deux sujets

`src/assemblage.ts`. Ordre de création : les dépôts (formations, sessions, inscriptions), le notificateur et l'horloge, puis les deux services, puis les routes, puis l'application. `ServiceInscriptions` n'a pas changé : il ne savait déjà rien de HTTP.

Relevé des changements dans `api-express` :

- un nouveau fichier de routes pour les inscriptions ;
- `application.ts` : un service de plus, `express.json()` et une ligne `use` ;
- `demarrer.ts` : cinq objets de plus à créer.

`http/erreurs.ts` ne change pas, car ce service renvoie un `Resultat` au lieu de lever une exception. La route le traduit elle-même : 404 pour une session inconnue, 409 pour un refus. Deux façons de signaler un échec cohabitent donc, et c'est une convention à fixer dans une équipe.

Comparez ce relevé avec l'ajout d'un module au chapitre 22.
