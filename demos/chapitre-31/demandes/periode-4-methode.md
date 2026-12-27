Écris une fonction TypeScript `libellerPeriode(debut: string, fin: string): string`
qui affiche en français les dates d'une session de formation.
Exporte-la. Réponds par un seul bloc de code.

Contexte : Node.js 26, sans bibliothèque. Les deux paramètres sont des jours
au format AAAA-MM-JJ, sans heure.

Règles :
- un seul jour s'écrit avec « le » ;
- plusieurs jours s'écrivent avec « du » et « au » ;
- le mois et l'année communs aux deux jours ne sont écrits qu'une fois,
  à la fin ;
- le premier jour du mois s'écrit « 1er » ;
- une fin antérieure au début lève une RangeError ;
- le résultat ne dépend pas du fuseau horaire de la machine.

Exemples :
- 2026-05-12 et 2026-05-12 : le 12 mai 2026
- 2026-05-12 et 2026-05-14 : du 12 au 14 mai 2026
- 2026-05-28 et 2026-06-01 : du 28 mai au 1er juin 2026
- 2026-12-29 et 2027-01-04 : du 29 décembre 2026 au 4 janvier 2027

Méthode :
- n'utilise ni Date, ni Intl, ni import ;
- découpe chaque jour avec split('-') et convertis les parties en nombres ;
- écris un tableau des douze mois en français ;
- construis d'abord la fin, toujours complète, puis le début, où tu ajoutes
  le mois s'il diffère de celui de la fin et l'année si elle diffère.
