# Corrigés du chapitre 19

Installez d'abord `application/etapes/chapitre-19/interface` avec `npm ci`. Lancez ensuite, dans ce dossier, `npm ci`, `npm run types`, puis `npm test`.

## 1. Prévoir les échecs

Résultats observés sur les dix tests de l'interface :

- « Réserver » à la place de « Demander une place » : quatre tests échouent, tous ceux du formulaire d'inscription. Ils cherchent le bouton par son nom. Ce n'est pas un défaut, mais un changement visible : on met les tests à jour.
- classe `champ` renommée : aucun échec. Les champs perdent pourtant leur apparence, ce que jsdom ne voit pas.
- `htmlFor` retiré : cinq tests échouent. C'est le seul de ces échecs qui signale un vrai défaut : le champ n'a plus de nom accessible.

## 2. Franchir une frontière

Le programme affiche `src/formations/CarteFormation.tsx : sessions`. Il faut en général corriger le code : c'est à la page de réunir une formation et ses sessions, comme le fait `PageFormation`. Modifier la table se défend si le besoin est durable, mais les deux sujets deviennent alors liés.

Le programme lit le texte des imports. Il ne voit pas `import('../sessions/…')`, ni un chemin écrit avec des guillemets doubles. Prettier remplace ces derniers par des apostrophes. Un import dynamique demanderait une analyse du code plus complète.

## 3. Tester la fiche

`src/PageFormation.test.tsx`. `within` limite la recherche à une ligne du tableau. Le deuxième test vérifie deux absences : ni alerte, ni tableau. Dans le troisième, une seule des deux réponses échoue, ce qui montre l'intérêt de deux lectures indépendantes.

## 4. Afficher la suite

`src/GrilleParPages.tsx` et son test. Le focus va sur la première carte ajoutée. S'il restait sur le bouton, la personne devrait remonter ; et quand le bouton disparaît, le focus serait perdu.

Quand un filtre change, la limite doit revenir à 24. Le plus simple est de donner au composant une clé issue des filtres : `<GrilleParPages key={parametres.toString()} … />`. Aucun effet n'est nécessaire.

## 5. Envoyer un courriel

Une clé limitée à l'envoi reste lisible par tous. N'importe qui peut envoyer des messages au nom du centre, épuiser le quota ou nuire à la réputation de son domaine. Limiter la clé réduit les dégâts, sans empêcher l'abus.

Répartition proposée : React demande une inscription ; l'API l'enregistre, puis appelle le service avec une clé gardée sur le serveur. Le navigateur ne fournit ni le destinataire, ni le texte.

Avant d'envoyer, l'API vérifie l'identité de la personne, l'existence de l'inscription et le fait qu'elle lui appartient. Elle prend l'adresse dans ses propres données, limite le nombre d'envois et n'envoie qu'une confirmation par inscription. Enfin, un échec du service ne doit pas annuler l'inscription : l'envoi est noté, puis tenté de nouveau.
