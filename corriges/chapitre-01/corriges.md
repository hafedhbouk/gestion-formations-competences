# Corrigés du chapitre 1

Plusieurs réponses sont possibles. Celles-ci montrent le niveau de précision attendu.

## Exercice 1. Rendre un besoin vérifiable

- « Le catalogue doit être facile à utiliser. » Une personne qui découvre le site trouve une formation d'un domaine donné en trois actions au plus, à partir de l'accueil.
- « Le site doit gérer beaucoup d'inscriptions. » Cinquante demandes envoyées en même temps à une session de 12 places produisent 12 inscriptions au plus, et chaque demande reçoit une réponse. Le nombre cinquante est à confirmer avec le centre.
- « Les données doivent être protégées. » Un apprenant qui demande la liste des inscrits d'une session reçoit un refus. Seuls le formateur de la session, le responsable de formation et l'administrateur la consultent.

## Exercice 2. Annuler une inscription

```text
Scénario 1 : annulation avant le début
  Étant donné une session complète qui commence demain et un apprenant inscrit
  Quand il annule son inscription
  Alors la session compte une inscription de moins
  Et un autre apprenant peut prendre la place

Scénario 2 : session commencée
  Étant donné une session commencée et un apprenant inscrit
  Quand il demande l'annulation
  Alors sa demande est refusée avec le motif « session commencée »

Scénario 3 : inscription d'une autre personne
  Étant donné une inscription qui appartient à un autre apprenant
  Quand un apprenant demande son annulation
  Alors sa demande est refusée
  Et l'inscription est conservée
```

Le troisième scénario ne vient pas des règles R1 à R5, mais de l'exigence Q4.

## Exercice 3. Gérer les salles

Questions à poser : une session change-t-elle de salle d'une séance à l'autre ? Qui réserve ? Que devient une session dont la salle ferme ?

En supposant une seule salle par session :

- User story : en tant que responsable de formation, je veux affecter une salle à une session afin d'éviter deux réservations au même moment.
- Règles : deux sessions dont les dates se chevauchent n'occupent pas la même salle ; la capacité d'une session ne dépasse pas celle de sa salle.
- Diagramme : une classe `Salle` avec un nom et une capacité. Une session a lieu dans 0 ou 1 salle ; une salle accueille 0, 1 ou plusieurs sessions.
- Priorité : importante. Le centre peut continuer à réserver les salles dans un tableau pendant les premières semaines.
