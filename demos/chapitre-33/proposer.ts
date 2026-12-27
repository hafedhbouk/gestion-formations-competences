// Usage : node proposer.ts
// Demande au modèle quatre routes et huit listes de paquets.
// Garde les réponses qui existent déjà.
import * as fs from 'node:fs';
import { demander } from '../chapitre-31/modele.ts';

async function garder(nom: string, demande: string, graine: number) {
  const fichier = `reponses/${nom}-${graine}.md`;
  if (fs.existsSync(fichier)) return;
  const messages = [{ role: 'user' as const, content: demande }];
  fs.writeFileSync(fichier, await demander(messages, 0.7, graine));
}

const paquets = fs.readFileSync('demandes/paquets.md', 'utf8');
const besoins = fs.readFileSync('besoins.txt', 'utf8').trim().split('\n');
for (const [rang, besoin] of besoins.entries()) {
  await garder('paquets', paquets.replace('BESOIN', besoin), rang + 1);
}

const route = fs.readFileSync('demandes/route.md', 'utf8');
for (let graine = 1; graine <= 4; graine++) {
  await garder('route', route, graine);
}
