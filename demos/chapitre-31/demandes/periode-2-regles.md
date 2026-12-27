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
