# Cahier des charges

Application de gestion des formations et des compétences.
Version 5, chapitre 35 : attestations (R8, R9, R10, US12).
Version 4, chapitre 34 : proposition de compétences (US11).
Version 3, chapitre 32 : liste d'attente (R6, R7, US10).

## 1. Contexte et objectif

Un centre de formation publie ses formations dans un document et reçoit
les inscriptions par courrier électronique. Des sessions sont surchargées,
d'autres sont annulées faute d'inscrits connus à temps.

L'application doit permettre de publier un catalogue, d'inscrire les
apprenants sans dépasser la capacité des sessions et de suivre les
compétences acquises.

## 2. Acteurs

- Visiteur : personne non connectée.
- Apprenant : s'inscrit aux sessions et suit ses compétences.
- Formateur : anime des sessions et valide des compétences.
- Responsable de formation : gère le catalogue et les sessions.
- Administrateur : gère les comptes et les rôles.

## 3. Règles métier

- R1. Une session complète refuse une nouvelle inscription.
- R2. Une même personne s'inscrit au plus une fois à une session.
- R3. Les inscriptions ferment au début de la session.
- R4. Une annulation faite avant le début libère la place.
- R5. La capacité d'une session est un entier supérieur ou égal à 1.
- R6. Une liste d'attente n'existe que pour une session complète et à venir.
  Une même personne y figure au plus une fois.
- R7. Une place libérée revient aussitôt à la première personne en attente.
- R8. Une attestation porte sur une session terminée et sur les compétences
  qui y ont été validées. Il en faut au moins une.
- R9. Une attestation délivrée ne change plus. Elle cesse d'être valable si
  l'une de ses validations est retirée.
- R10. La vérification se fait par un code impossible à deviner. Elle ne
  montre que le contenu de l'attestation.

## 4. User stories

| N° | En tant que | Je veux | Afin de | Priorité |
|---|---|---|---|---|
| US1 | visiteur | consulter et filtrer le catalogue | trouver une formation adaptée | Indispensable |
| US2 | apprenant | m'inscrire à une session ouverte | réserver ma place | Indispensable |
| US3 | apprenant | annuler mon inscription | libérer une place que je n'occuperai pas | Indispensable |
| US4 | responsable de formation | créer une formation et ouvrir des sessions | publier l'offre du centre | Indispensable |
| US5 | formateur | voir les personnes inscrites à mes sessions | préparer ma séance | Indispensable |
| US6 | administrateur | attribuer un rôle à un compte | limiter les droits de chacun | Indispensable |
| US7 | formateur | valider les compétences d'un apprenant | attester ce qui est acquis | Importante |
| US8 | apprenant | consulter mes compétences | connaître ma progression | Importante |
| US9 | responsable de formation | voir le remplissage des sessions | ouvrir ou regrouper des sessions à temps | Importante |
| US10 | apprenant | rejoindre une liste d'attente | profiter d'un désistement | Facultative |
| US11 | responsable de formation | recevoir une proposition de compétences | décrire plus vite une formation | Facultative |
| US12 | apprenant | obtenir une attestation | prouver mes compétences | Facultative |

## 5. Critères d'acceptation

### US2. S'inscrire à une session ouverte

```text
Scénario 1 : il reste une place
  Étant donné une session de 12 places qui compte 11 inscriptions
  Quand un apprenant non inscrit demande une place
  Alors son inscription est enregistrée
  Et la session est affichée comme complète

Scénario 2 : la session est complète
  Étant donné une session de 12 places qui compte 12 inscriptions
  Quand un apprenant non inscrit demande une place
  Alors sa demande est refusée avec le motif « session complète »
  Et la session compte toujours 12 inscriptions

Scénario 3 : l'apprenant est déjà inscrit
  Étant donné un apprenant inscrit à une session
  Quand il demande de nouveau une place dans cette session
  Alors sa demande est refusée avec le motif « déjà inscrit »

Scénario 4 : deux demandes pour la dernière place
  Étant donné une session à laquelle il reste une place
  Quand deux apprenants demandent cette place au même moment
  Alors une seule inscription est enregistrée
```

### US10. Rejoindre une liste d'attente

```text
Scénario 1 : la session est complète
  Étant donné une session complète, avec une personne en attente
  Quand un apprenant non inscrit rejoint la liste
  Alors il est en attente, au rang 2
  Et le nombre de places restantes reste à 0

Scénario 2 : la liste n'a pas lieu d'être
  Étant donné une session qui a encore une place, ou qui a commencé
  Quand un apprenant demande à rejoindre la liste
  Alors sa demande est refusée avec le motif correspondant

Scénario 3 : l'apprenant est déjà connu
  Étant donné un apprenant inscrit à la session, ou déjà en attente
  Quand il demande à rejoindre la liste
  Alors sa demande est refusée et son rang ne change pas

Scénario 4 : une personne inscrite se désiste
  Étant donné une session complète et deux personnes en attente
  Quand une personne inscrite annule avant le début
  Alors la première en attente est inscrite
  Et la seconde passe au rang 1

Scénario 5 : une personne en attente renonce
  Étant donné une session complète et deux personnes en attente
  Quand la première renonce
  Alors personne d'autre n'est inscrit
  Et la seconde passe au rang 1

Scénario 6 : deux actions au même moment
  Étant donné une session complète et des personnes en attente
  Quand des annulations et des renoncements arrivent ensemble
  Alors aucune place ne reste libre tant qu'une personne attend
  Et la capacité n'est jamais dépassée
```

Hors du périmètre : message au bénéficiaire, délai pour refuser la place.

### US7. Valider les compétences d'un apprenant

```text
Scénario 1 : la compétence est validée
  Étant donné une session terminée et le formateur qui l'a animée
  Et un apprenant dont l'inscription à cette session est active
  Quand le formateur valide une compétence visée par la formation
  Alors elle est acquise, avec la date et le nom du formateur

Scénario 2 : l'inscription a été annulée
  Étant donné un apprenant qui a annulé son inscription
  Quand le formateur valide une de ses compétences
  Alors la validation est refusée : « inscription annulée »

Scénario 3 : la session n'est pas terminée
  Étant donné une session à venir ou en cours
  Quand le formateur valide une compétence d'un inscrit
  Alors la validation est refusée : « session non terminée »

Scénario 4 : la demande sort du cadre de la session
  Étant donné une compétence non visée, ou un autre formateur
  Quand la validation est demandée
  Alors elle est refusée

Scénario 5 : la compétence est déjà acquise
  Étant donné un apprenant qui possède la compétence
  Quand le formateur la valide de nouveau
  Alors la première validation est conservée, sans doublon

Scénario 6 : la validation était une erreur
  Étant donné une compétence validée par le formateur
  Quand il retire cette validation
  Alors la compétence n'est plus acquise
```

### US11. Recevoir une proposition de compétences

```text
Scénario 1 : le modèle propose
  Étant donné une formation et son responsable
  Quand il demande une proposition
  Alors chaque compétence apparaît dès qu'elle est prête, non cochée
  Et rien n'est enregistré tant qu'il n'a pas coché et enregistré

Scénario 2 : une compétence existe déjà
  Étant donné une compétence connue du centre
  Quand la proposition la contient
  Alors le libellé du catalogue est repris, sans doublon

Scénario 3 : le modèle est absent, lent ou en panne
  Quand la proposition ne peut pas aboutir
  Alors des compétences proches du catalogue sont montrées
  Et la page dit que le modèle n'a pas répondu
  Et la saisie à la main reste possible

Scénario 4 : la présentation contient une instruction
  Étant donné un texte écrit pour détourner le modèle
  Quand il demande une proposition
  Alors aucune donnée n'est modifiée
  Et le responsable reste seul à choisir
```

Hors du périmètre : évaluer un apprenant, choisir à la place du
responsable.

### US12. Obtenir une attestation

```text
Scénario 1 : l'attestation est délivrée
  Étant donné une session terminée où deux compétences sont validées
  Quand l'apprenant demande son attestation
  Alors elle porte son nom, la formation, les dates et les compétences
  Et chaque compétence porte sa date et le nom du formateur

Scénario 2 : rien n'est encore validé
  Quand l'apprenant demande une attestation
  Alors elle est refusée : « aucune compétence validée »

Scénario 3 : la demande est répétée
  Quand l'apprenant redemande une attestation, même deux fois ensemble
  Alors il reçoit la même

Scénario 4 : une compétence est validée ensuite
  Quand l'apprenant redemande une attestation
  Alors il en reçoit une nouvelle, et l'ancienne reste valable

Scénario 5 : une validation est retirée
  Quand un tiers vérifie l'attestation qui la mentionne
  Alors il lit qu'elle n'est plus valable

Scénario 6 : un tiers vérifie
  Étant donné une personne sans compte, avec le code
  Quand elle le saisit, en minuscules ou sans tirets
  Alors elle voit l'attestation, sans courriel ni identifiant

Scénario 7 : le code est inconnu
  Alors la réponse est « attestation inconnue », sans autre détail

Scénario 8 : la formation change de titre
  Alors l'attestation déjà délivrée garde l'ancien titre

Scénario 9 : la session est celle d'une autre personne
  Alors la demande est refusée comme au scénario 2
```

Hors du périmètre : signature électronique, envoi par courriel, diplôme
reconnu par l'État.

Les critères des autres user stories seront écrits avant leur réalisation.

## 6. Exigences de qualité

- Q1. L'interface respecte le niveau AA des règles WCAG 2.2.
- Q2. Le parcours d'inscription s'utilise au clavier et sur un écran de
  320 pixels de large.
- Q3. Chaque règle métier est vérifiée par le serveur, même si
  l'interface la vérifie aussi.
- Q4. Une personne n'accède qu'aux données permises par son rôle.
- Q5. Une sauvegarde de la base est restaurée avec succès avant la mise
  en service.

## 7. Hors du périmètre

Paiement en ligne, cours à distance, application mobile native,
paie des formateurs, réservation des salles.
