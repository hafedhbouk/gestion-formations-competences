// Usage : node evaluer.ts <demande> [essais], par exemple statut-2-regles
// Interroge un modèle, ou relit les réponses déjà enregistrées.
import * as fs from 'node:fs';
import { join } from 'node:path';
import { executer, extraireCode } from './executer.ts';
import { demander } from './modele.ts';
import type { Tache } from './taches/tache.ts';

const nom = process.argv[2]!;
const essais = Number(process.argv[3] ?? 10);
const sujet = nom.split('-')[0]!;
const { TACHE }: { TACHE: Tache } = await import(`./taches/${sujet}.ts`);
const demande = fs.readFileSync(join('demandes', `${nom}.md`), 'utf8');
const dossier = join('reponses', nom);
fs.mkdirSync(dossier, { recursive: true });

const resultats: boolean[][] = [];
for (let graine = 1; graine <= essais; graine++) {
  const fichier = join(dossier, `${graine}.md`);
  if (!fs.existsSync(fichier)) {
    const messages = [{ role: 'user' as const, content: demande }];
    fs.writeFileSync(fichier, await demander(messages, 0.7, graine));
  }
  const code = extraireCode(fs.readFileSync(fichier, 'utf8'));
  resultats.push(executer(code, sujet));
}

TACHE.cas.forEach(({ nom }, rang) => {
  const reussites = resultats.filter((resultat) => resultat[rang]).length;
  console.log(`${nom} : ${reussites}/${essais}`);
});
const justes = resultats.filter((r) => r.length > 0 && r.every(Boolean)).length;
console.log(`Réponses entièrement justes : ${justes}/${essais}`);
