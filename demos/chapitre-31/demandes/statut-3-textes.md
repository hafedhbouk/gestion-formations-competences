Écris une fonction TypeScript
`statutSession(debut: string, fin: string, jour: string): string`
qui donne le statut d'une session de formation pour un jour donné.
Exporte-la. Réponds par un seul bloc de code.

Contexte : Node.js 26, sans bibliothèque. Les trois paramètres sont des jours
au format AAAA-MM-JJ, sans heure. L'ordre alphabétique de ces textes est
celui des dates.

Règles :
- avant le premier jour, le statut est « à venir » ;
- du premier au dernier jour compris, le statut est « en cours » ;
- après le dernier jour, le statut est « terminée » ;
- une fin antérieure au début lève une RangeError.

Compare les textes directement, avec < et >, sans les convertir en dates.
N'écris aucun import : RangeError existe déjà dans le langage.
