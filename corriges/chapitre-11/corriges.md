# Corrigés du chapitre 11

Le code se trouve dans `solutions.ts` et `attente.ts`. Installez d'abord les dépendances du dossier `catalogue`, puis lancez depuis celui-ci :

```bash
npx tsc -p ../corriges/chapitre-11
node ../corriges/chapitre-11/verifier.ts
```

`verifier.ts` essaie aussi les règles et les gardes du chapitre.

## Exercice 1. Prévoir la réponse du compilateur

| Fichier | `tsc` | Node.js |
|---|---|---|
| `places.ts` | TS2739, propriétés manquantes | Affiche `NaN` |
| `absence.ts` | TS18048, valeur peut-être absente | `TypeError` |
| `annulation.ts` | TS2339, propriété absente d'un membre | Rien : la fonction n'est pas appelée |

Corrections : transmettre une vraie session ; tester `troisieme !== undefined` ; tester `inscription.statut === 'annulee'` avant de lire la date, et prévoir un texte pour l'autre cas.

## Exercice 2. Chercher une formation

Le type du résultat est `Formation | undefined`, car l'identifiant peut être inconnu. L'appelant ne peut pas lire `titre` avant d'avoir traité l'absence.

## Exercice 3. Lire une capacité

La chaîne vide doit être refusée avant `Number`, qui la transformerait en zéro. `Number.isInteger` écarte à la fois `NaN` et `1.5`. La fonction applique la règle R5.

## Exercice 4. La liste d'attente

Voir `attente.ts`. Retirez la branche `'en-attente'` : `tsc` refuse l'affectation à `never`. L'état ajouté pose aussi une question de règle : une personne en attente occupe-t-elle une place ? Dans notre code, seules les inscriptions actives comptent ; la réponse est donc non.

## Exercice 5. Valider une compétence

La fonction traite les scénarios 1 à 4. Le scénario 5 demande de connaître les compétences déjà acquises, et le scénario 6 concerne un retrait, donc une autre opération. La date et le nom du formateur doivent être enregistrés avec l'acquisition : il manque un type, par exemple `CompetenceAcquise`.

Nous avons réuni « autre formateur » et « compétence non visée » sous le motif `hors-cadre`, car le cahier des charges ne donne pas de message distinct. La comparaison `jour <= session.fin` considère que la session occupe toute sa dernière journée.
