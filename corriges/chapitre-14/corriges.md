# Corrigés du chapitre 14

Lancez `npm ci`, puis `npm run types` et `npm test`. Le code est dans `solutions.ts`, les essais dans `solutions.test.ts`.

## 1. Tester un garde de type

Un test vérifie les valeurs acceptées, avec et sans formateur. Un test paramétré réunit les valeurs refusées. Chaque ligne ne change qu'une propriété par rapport à une session correcte : si elle échoue, la cause est évidente. Remplacez ensuite `>= 1` par `>= 0` dans le garde : la ligne « une capacité nulle » doit échouer.

## 2. Compter les jours

Le premier et le dernier jour comptent tous les deux, d'où le `+ 1`. `Date.parse` lit une date seule en temps universel : le passage à l'heure d'été ne change donc pas le résultat. La troisième ligne le vérifie, du 27 au 29 mars 2027. Il reste à décider ce que doit faire la fonction si la fin précède le début ; nous supposons ici que la session a déjà été contrôlée.

## 3. Reprendre un calcul d'assiduité

Écrivez d'abord les tests sur `calc`, sans y toucher. Ils révèlent les règles cachées : une absence justifiée ne compte pas, et un tiret remplace un taux impossible à calculer. La nouvelle version sépare le calcul de l'affichage. Les mêmes six cas passent avec les deux versions, ce qui prouve que le comportement est conservé pour ces cas.

## 4. Filtrer les sessions affichées

`normalize('NFD')` sépare la lettre de son accent, que l'expression régulière retire ensuite. La propriété `hidden` cache aussi la ligne aux lecteurs d'écran. Le message, placé dans l'élément `role="status"`, annonce le nombre de résultats. Attention à `page.css` : la règle `display: flex` des lignes l'emporte sur `hidden`, et la ligne resterait visible. Ajoutez `[hidden] { display: none !important; }`. jsdom ne montre pas ce défaut, car il ne met pas la page en forme : il faut regarder dans un navigateur.

## 5. Quand la confirmation échoue

L'inscription est enregistrée avant l'envoi du message. Si la messagerie est arrêtée, la demande est donc rejetée alors que la place est prise. Une nouvelle tentative répond « Vous êtes déjà inscrit ».

L'inscription est le résultat attendu ; le message est secondaire. `NotificateurFiable` garde donc le message à renvoyer et laisse l'inscription réussir. Le service n'a pas changé. Limite : si l'enregistrement du message échoue à son tour, la panne remonte. Dans une base de données, on écrirait l'inscription et le message à envoyer dans la même transaction.
