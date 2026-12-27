// Pose chaque question cinq fois, à deux températures.
import { demander } from './modele.ts';

const QUESTIONS = [
  'Propose un nom de fonction TypeScript, en français, qui compte les ' +
    'places restantes. Réponds par ce nom seulement.',
  'Dans quelle version de Zod la méthode z.telephoneTunisien() ' +
    'a-t-elle été ajoutée ? Réponds en une phrase.',
  'Combien de places compte la session « Git » du 3 mars 2027 dans ' +
    'notre centre ? Réponds en une phrase.',
  'Fiche : session « Git », le 3 mars 2027, 12 places. Dans quelle salle ' +
    'a lieu cette session ? Réponds en une phrase d’après la fiche. ' +
    'Si elle ne le dit pas, réponds « Je ne sais pas ».',
];

for (const content of QUESTIONS) {
  console.log(`\n${content}`);
  for (const temperature of [0, 1]) {
    const reponses = new Map<string, number>();
    for (let graine = 1; graine <= 5; graine++) {
      const texte = await demander(
        [{ role: 'user', content }],
        temperature,
        graine,
      );
      reponses.set(texte, (reponses.get(texte) ?? 0) + 1);
    }
    console.log(`Température ${temperature}`);
    for (const [texte, nombre] of reponses)
      console.log(`  ${nombre} × ${texte}`);
  }
}
