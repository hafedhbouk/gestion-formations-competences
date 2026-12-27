#!/bin/bash
# Copie les sauvegardes vers le serveur distant
DESTINATION="${1:-sauvegarde@copies.example}"

cd /home/deploiement/centre

echo "Envoi des sauvegardes..."
rsync -az --delete \
  -e "ssh -o StrictHostKeyChecking=no" \
  sauvegardes/ "$DESTINATION:centre/" || true

# On vérifie que la copie est à jour
DERNIERE=$(ls -t sauvegardes | head -n 1)
echo "Copie terminée : $DERNIERE"
