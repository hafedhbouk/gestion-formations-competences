# Ressources de l'API

Première liste, fin du chapitre 2. Les chapitres 20 à 25 la réalisent et la précisent.

| Opération | Effet | Origine | Rôle |
|---|---|---|---|
| `GET /api/formations` | Lister, filtrer par `domaine` | US1 | Tous |
| `GET /api/formations/:id` | Lire une formation | US1 | Tous |
| `POST /api/formations` | Créer une formation | US4 | Responsable |
| `GET /api/formations/:id/sessions` | Lister ses sessions | US1 | Tous |
| `POST /api/formations/:id/sessions` | Ouvrir une session | US4 | Responsable |
| `GET /api/formations/:id/competences` | Lister les compétences visées | US7 | Tous |
| `PUT /api/formations/:id/competences` | Remplacer la liste | US4, US11 | Responsable |
| `POST /api/formations/:id/competences/proposition` | Recevoir une proposition, en flux d'événements | US11 | Responsable |
| `POST /api/sessions/:id/inscriptions` | S'inscrire | US2 | Apprenant |
| `POST /api/sessions/:id/attente` | Rejoindre la liste d'attente | US10 | Apprenant |
| `GET /api/sessions/:id/inscriptions` | Voir les inscrits | US5 | Formateur de la session, responsable |
| `PATCH /api/inscriptions/:id` | Annuler ou quitter la liste, en modifiant le statut | US3 | Apprenant concerné |
| `PATCH /api/utilisateurs/:id` | Attribuer un rôle | US6 | Administrateur |
| `POST /api/utilisateurs` | Créer son compte | Chapitre 25 | Tous |
| `GET /api/utilisateurs/moi` | Lire son compte | Chapitre 25 | Personne connectée |
| `POST /api/connexion` | Se connecter | Chapitre 25 | Tous |
| `POST /api/connexion/renouvellement` | Obtenir un nouveau jeton d'accès | Chapitre 25 | Porteur du cookie |
| `DELETE /api/connexion` | Se déconnecter | Chapitre 25 | Porteur du cookie |
| `GET /api/utilisateurs` | Lister les comptes, par pages (`apres`, `limite`) | US6 | Administrateur |
| `GET /api/utilisateurs/formateurs` | Lister les formateurs | US4 | Responsable |
| `GET /api/utilisateurs/moi/inscriptions` | Lister ses inscriptions | US3 | Apprenant |
| `GET /api/utilisateurs/moi/competences` | Lister ses compétences | US8 | Apprenant |
| `GET /api/utilisateurs/moi/sessions` | Lister les sessions que l'on anime | US5 | Formateur |
| `GET /api/sessions/:id/competences` | Voir les inscrits et leurs compétences | US7 | Formateur de la session |
| `PUT /api/sessions/:id/competences/:id/apprenants/:id` | Valider une compétence | US7 | Formateur de la session |
| `DELETE /api/sessions/:id/competences/:id/apprenants/:id` | Retirer une validation | US7 | Formateur de la session |
| `POST /api/sessions/:id/attestations` | Obtenir son attestation, la même si rien n'a changé | US12 | Apprenant concerné |
| `GET /api/attestations/:code` | Vérifier une attestation | US12 | Tous |
| `POST /api/documents/questions` | Poser une question aux documents du centre | Complément | Personne connectée |
| `GET /api/documents/:id` | Lire un document, si son audience le permet | Complément | Personne connectée |
| `GET /api/statistiques/remplissage` | Voir le remplissage | US9 | Responsable |

## Réponses prévues pour une inscription

| Situation | Code |
|---|---|
| Inscription enregistrée | 201 |
| Personne non connectée | 401 |
| Rôle insuffisant | 403 |
| Session inconnue | 404 |
| Session complète (R1), déjà inscrit (R2), session commencée (R3) | 409 |
| Attente demandée alors qu'il reste des places (R6) | 409 |

Les opérations déjà réalisées sont décrites, avec leurs réponses, dans la documentation générée de `api/` (`/api/documentation`, chapitre 23).

Depuis le chapitre 24, `GET /api/formations` accepte aussi `limite` (1 à 100, 50 par défaut) et `apres` (dernier titre reçu).

Depuis le chapitre 25, l'identité vient du jeton d'accès : la demande d'inscription n'a plus de corps.

Depuis le chapitre 27, les demandes et les réponses sont décrites dans `contrats/`. `POST /api/formations/:id/sessions` accepte un `formateurId` facultatif.
