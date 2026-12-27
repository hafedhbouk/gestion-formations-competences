// Usage : node proposer.ts <demande>, par exemple annuler ou deboguer
// Demande quatre réponses au modèle ; garde celles qui existent déjà.
import * as fs from 'node:fs';
import { demander } from '../chapitre-31/modele.ts';

const nom = process.argv[2]!;
const demande = fs.readFileSync(`demandes/${nom}.md`, 'utf8');

for (let graine = 1; graine <= 4; graine++) {
  const fichier = `reponses/${nom}-${graine}.md`;
  if (fs.existsSync(fichier)) continue;
  const messages = [{ role: 'user' as const, content: demande }];
  fs.writeFileSync(fichier, await demander(messages, 0.7, graine));
}
