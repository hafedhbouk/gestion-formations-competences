import { globSync, readFileSync } from 'node:fs';

// Chaque dossier de src, et ceux dont il a le droit de dépendre.
const PERMIS: Record<string, string[]> = {
  composants: [],
  api: ['composants'],
  formulaires: ['composants'],
  suivies: ['composants'],
  formations: ['api', 'composants', 'suivies'],
  sessions: ['api', 'composants', 'formulaires'],
  inscriptions: ['api', 'composants', 'formulaires', 'sessions'],
  disposition: ['composants', 'suivies'],
};

const ecarts: string[] = [];

for (const fichier of globSync('src/*/*.{ts,tsx}')) {
  const dossier = fichier.split(/[\\/]/)[1] ?? '';
  const permis = PERMIS[dossier];
  if (!permis || fichier.includes('.test.')) continue;

  const code = readFileSync(fichier, 'utf8');
  for (const [, cible = ''] of code.matchAll(/from '\.\.\/([^/']+)\//g)) {
    if (!permis.includes(cible)) ecarts.push(`${fichier} : ${cible}`);
  }
}

console.log(ecarts.join('\n') || 'Dépendances conformes.');
process.exitCode = ecarts.length > 0 ? 1 : 0;
