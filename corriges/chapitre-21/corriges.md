# Corrigés du chapitre 21

Les fichiers 1 à 5 s'exécutent dans la base `centre`, créée à partir de `application/base` :

```bash
psql -U postgres -d centre -f 1-normaliser.sql
```

Ils ne modifient pas durablement la base : les tables de l'exercice 1 sont temporaires, et les exercices 4 et 5 finissent par `ROLLBACK`. Le fichier 6 demande une base volumineuse :

```bash
createdb -U postgres volume
psql -U postgres -d volume -f ../../base/schema.sql -f ../../base/essais/volume.sql
```

## 1. Normaliser un tableau

La première question échoue : `materiel` contient plusieurs valeurs. Trois tables conviennent, `salle`, `materiel` et leur liaison. La recherche devient une égalité, sans découpage de texte ni faute de frappe possible.

## 2. Interroger le centre

- Deux formations n'ont pas de session : l'API avec NestJS et la représentation des données. `LEFT JOIN` suivi de `IS NULL` garde les lignes sans correspondance.
- Karim Belhadj anime 70 heures. La session de juin n'a pas de formateur et n'est donc comptée pour personne.
- Six personnes ont au moins quatre inscriptions actives.

## 3. Calculer un taux

La première requête annonce 240 places pour le domaine « données ». Il y en a 36. La jointure produit une ligne par inscription, et la capacité de la session est additionnée autant de fois. On compte donc d'abord les inscrits de chaque session, puis on additionne. `WITH` donne un nom à ce résultat intermédiaire.

Taux obtenus : conception 75 %, développement 73 %, données 53 %.

## 4. Attendre une place

La clé primaire réunit la session et la personne : on n'attend pas deux fois. Les clés étrangères écartent les identifiants inconnus. La base ne vérifie pas que la session est complète, ni que la personne n'est pas déjà inscrite ; le service s'en charge.

`DELETE … RETURNING` et `INSERT` forment une seule instruction. L'ensemble doit aussi verrouiller la session, comme pour une inscription ordinaire, sinon une autre demande peut prendre la place libérée.

## 5. Annuler une session

La session reçoit une date et un motif d'annulation, présents ensemble ou absents ensemble. Les sept inscriptions actives deviennent annulées à la même date, ce qui permet de retrouver les personnes à prévenir. L'inscription annulée auparavant garde sa propre date.

Limite : une personne qui aurait annulé le même jour serait aussi prévenue. Une colonne qui distingue les deux cas lèverait le doute. Les requêtes du tableau de bord doivent désormais écarter les sessions annulées.

## 6. Choisir un index

- Les vingt prochaines sessions : l'index `session_debut` évite le tri et la lecture complète. Nous sommes passés de 67 à 22 blocs. Le gain est modeste, car la table des sessions tient dans 64 blocs.
- Les inscriptions d'une session : `inscription_active_unique` commence par `session_id` et sert déjà aux inscriptions actives.
- Le nombre total d'inscriptions actives : un index n'aide pas ici, puisque toutes les lignes sont concernées. Dans notre essai, PostgreSQL lit la table entière en 2 449 blocs.
