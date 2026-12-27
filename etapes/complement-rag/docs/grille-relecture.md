# Grille de relecture

À remplir pour toute modification produite avec une IA, avant la demande
de tirage. Une case sans preuve vaut « non ».

| Point | Question | Preuve attendue |
| --- | --- | --- |
| Besoin | Chaque critère d'acceptation est-il servi, à l'adresse et sous la forme demandées ? | critère relu à côté du code |
| Besoin | Le code fait-il autre chose que ce qui était demandé ? | liste des fichiers modifiés |
| Droits | Qui peut appeler cette route ? Seulement pour ses propres données ? | test 401, test 403 |
| Entrées | Tout ce qui vient du client est-il validé et borné ? | test 400 |
| Sorties | Chaque champ renvoyé est-il nécessaire à l'écran ? | champs nommés, test de la réponse entière |
| Échecs | Que se passe-t-il au deuxième appel, sans résultat, en cas de panne ? | test, message sans détail interne |
| Secrets | Une clé, un mot de passe ou une adresse interne sont-ils écrits ? | recherche dans la modification |
| Paquets | Chaque nouveau paquet existe-t-il, est-il voulu, a-t-il une raison ? | `npm run registre` |
| Origine | Un long passage ressemble-t-il à un code publié ? | source et licence notées |
| Données | Une donnée réelle a-t-elle quitté le projet, ou est-elle entrée dans les tests ? | contexte envoyé, jeux de test |

Décision : accepter, corriger ou refuser. Nom du relecteur et date.
