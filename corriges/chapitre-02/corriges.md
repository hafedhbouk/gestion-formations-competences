# Corrigés du chapitre 2

## Exercice 1. Observer une page

Les nombres dépendent de la page et du jour. Une réponse complète relève la première requête, son code et son type `text/html`, puis relie chaque requête suivante à l'élément de la page qui l'a provoquée. Au second chargement, plusieurs fichiers sont fournis par le cache. Avec l'option qui désactive le cache, ils sont demandés de nouveau.

## Exercice 2. Choisir un code d'état

1. Une formation est créée : 201, avec son adresse dans `Location`.
2. Le corps n'est pas du JSON valide : 400.
3. Une personne non connectée demande la liste des inscrits : 401.
4. Une apprenante connectée demande la liste des inscrits d'une session : 403.
5. L'apprenant est déjà inscrit : 409. La demande est correcte, mais elle contredit l'état actuel.
6. La base de données ne répond plus : 500 si l'erreur n'était pas prévue, 503 si le serveur sait que l'indisponibilité est temporaire. Répondre 200 avec un message d'erreur serait une faute : les programmes clients croiraient au succès.

## Exercice 3. Une réponse perdue

- Le client ne sait pas si la demande a échoué avant ou après son traitement.
- `POST` n'est pas idempotente : répétée, la demande pourrait créer deux inscriptions.
- La règle R2 protège le centre. La seconde demande reçoit 409, avec le motif « déjà inscrit ». L'interface peut alors relire l'état et afficher que la place est réservée.
- Une lecture avec `GET` peut être répétée sans risque.

## Exercice 4. Choisir une durée de conservation

- Logo dont le nom change à chaque version : `max-age` long, par exemple une année (`max-age=31536000`).
- Page d'accueil : `no-cache`, pour vérifier à chaque visite qu'elle est à jour.
- Liste des inscrits d'une session : `no-store`, car elle contient des données personnelles.
- Catalogue public : une durée courte, par exemple `max-age=60`. Un retard d'une minute est acceptable ; à confirmer avec le centre.

## Exercice 5. Les compétences et le remplissage

Une solution possible :

| Opération | Effet | Rôle |
|---|---|---|
| `GET /api/utilisateurs/:id/competences` | Lire les compétences acquises (US8) | La personne elle-même, le responsable |
| `PUT /api/utilisateurs/:id/competences/:competenceId` | Valider une compétence (US7) | Formateur |
| `DELETE /api/utilisateurs/:id/competences/:competenceId` | Corriger une validation faite par erreur | Formateur |
| `GET /api/sessions?du=2027-03-01&au=2027-03-31` | Lire les sessions d'un mois, avec leur capacité et leur nombre d'inscrits (US9) | Responsable |

`PUT` convient à la validation : l'adresse désigne déjà l'élément, et répéter la demande donne le même résultat. Une adresse comme `/api/validerCompetence` décrirait une action, et non une ressource.

Point à discuter avec le centre : un formateur peut-il valider les compétences d'une personne qui n'a suivi aucune de ses sessions ?
