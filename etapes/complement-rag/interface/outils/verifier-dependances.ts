import { globSync, readFileSync } from 'node:fs';

// Chaque dossier de src, et ceux dont il a le droit de dépendre.
const PERMIS: Record<string, string[]> = {
  composants: [],
  api: ['composants'],
  connexion: ['api', 'composants', 'formulaires'],
  formulaires: ['api', 'composants'],
  suivies: ['composants'],
  comptes: ['api', 'composants', 'formulaires'],
  formations: ['api', 'composants', 'formulaires', 'suivies'],
  sessions: ['api', 'composants', 'formulaires'],
  attestations: ['api', 'composants', 'sessions'],
  inscriptions: [
    'api',
    'attestations',
    'composants',
    'formulaires',
    'sessions',
  ],
  competences: ['api', 'composants'],
  statistiques: ['api', 'sessions'],
  disposition: ['api', 'composants', 'connexion', 'suivies'],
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
