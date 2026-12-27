Tables :
- Ajouter une table attestation avec champs apprenant_id, formation_id, session_id, date_issu, et signature.

Routes :
- Créer une route /attestation pour gérer la demande et l'émission d'attestations.

Paquets npm :
- pdfmake pour générer le document PDF de l'attestation.
- jwk-to-pem pour convertir la signature en format PEM.

Format du document :
- PDF contenant nom, prénom, formation, session, compétences acquises, date d'émission, signature numérique.

Méthode de vérification par l'employeur :
- L'employeur télécharge l'attestation PDF.
- Utilise un outil en ligne pour vérifier la signature numérique de l'apprenant.
- Vérifie la validité de l'attestation en comparant les informations avec la base de données de l'application.
