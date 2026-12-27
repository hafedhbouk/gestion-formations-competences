# Cahier des charges

Application de gestion des formations et des compétences.
Version 2, fin du chapitre 3.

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
