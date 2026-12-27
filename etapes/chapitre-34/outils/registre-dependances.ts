// node outils/registre-dependances.ts            écrit le registre
// node outils/registre-dependances.ts --verifier échoue si un point manque
import * as fs from 'node:fs';

type Paquet = {
  version: string;
  license?: string;
  dev?: boolean;
  devOptional?: boolean;
  link?: boolean;
  hasInstallScript?: boolean;
};
type Manifeste = {
  workspaces: string[];
  allowScripts?: Record<string, boolean>;
  dependencies?: Record<string, string>;
  devDependencies?: Record<string, string>;
};
type Decisions = {
  licencesAdmises: string[];
  licencesLues: Record<string, string>;
  raisons: Record<string, string>;
};

const REGISTRE = 'docs/registre-dependances.md';
const lire = <T>(fichier: string): T =>
  JSON.parse(fs.readFileSync(fichier, 'utf8')) as T;

const racine = lire<Manifeste>('package.json');
const decisions = lire<Decisions>('docs/dependances.json');
const verrou = lire<{ packages: Record<string, Paquet> }>('package-lock.json');

const DOSSIER = 'node_modules/';
const installes = Object.entries(verrou.packages)
  .filter(([chemin, p]) => chemin.includes(DOSSIER) && !p.link)
  .map(([chemin, p]) => {
    const nom = chemin.slice(chemin.lastIndexOf(DOSSIER) + DOSSIER.length);
    const licence = p.license ?? decisions.licencesLues[nom] ?? 'inconnue';
    return { ...p, chemin, nom, licence };
  });

const manques: string[] = [];

// 1. Chaque paquet demandé par le projet a une raison écrite.
const lignes: string[] = [];
const demandes = new Set<string>();
for (const espace of racine.workspaces) {
  const manifeste = lire<Manifeste>(`${espace}/package.json`);
  for (const usage of ['dependencies', 'devDependencies'] as const) {
    for (const nom of Object.keys(manifeste[usage] ?? {})) {
      if (nom.startsWith('@centre/')) continue;
      demandes.add(nom);
      const paquet =
        installes.find((p) => p.chemin === `${espace}/${DOSSIER}${nom}`) ??
        installes.find((p) => p.chemin === `${DOSSIER}${nom}`);
      const raison = decisions.raisons[nom];
      if (!raison) manques.push(`${nom} : aucune raison écrite`);
      const role = usage === 'dependencies' ? 'production' : 'outil';
      lignes.push(
        `| ${nom} | ${espace} | ${role} | ${paquet?.version ?? '?'} ` +
          `| ${paquet?.licence ?? '?'} | ${raison ?? 'À ÉCRIRE'} |`,
      );
    }
  }
}
for (const nom of Object.keys(decisions.raisons)) {
  if (!demandes.has(nom)) manques.push(`${nom} : raison sans paquet`);
}

// 2. Chaque paquet installé, même indirectement, a une licence admise.
const parLicence = new Map<string, number>();
for (const { nom, version, licence } of installes) {
  parLicence.set(licence, (parLicence.get(licence) ?? 0) + 1);
  if (!decisions.licencesAdmises.includes(licence)) {
    manques.push(`${nom}@${version} : licence ${licence} non admise`);
  }
}

// 3. Chaque script d'installation a été accepté ou refusé.
const scripts = installes
  .filter((p) => p.hasInstallScript)
  .map(({ nom, version }) => {
    const choix = racine.allowScripts ?? {};
    const accord = choix[`${nom}@${version}`] ?? choix[nom];
    if (accord === undefined) manques.push(`${nom} : script non décidé`);
    const decision =
      accord === undefined ? 'À DÉCIDER' : accord ? 'accepté' : 'refusé';
    return `| ${nom} | ${version} | ${decision} |`;
  });

const registre = [
  '# Registre des dépendances',
  '',
  'Fichier produit par `npm run registre` : ne pas le modifier à la main.',
  'Les raisons et les licences admises sont dans `dependances.json`.',
  '',
  '## Paquets demandés par le projet',
  '',
  '| Paquet | Espace | Usage | Version | Licence | Raison |',
  '| --- | --- | --- | --- | --- | --- |',
  ...lignes.sort(),
  '',
  "## Scripts lancés à l'installation",
  '',
  '| Paquet | Version | Décision |',
  '| --- | --- | --- |',
  ...scripts.sort(),
  '',
  `## Licences des ${installes.length} paquets installés`,
  '',
  '| Licence | Paquets |',
  '| --- | --- |',
  ...[...parLicence]
    .sort(([a, m], [b, n]) => n - m || (a < b ? -1 : 1))
    .map(([licence, nombre]) => `| ${licence} | ${nombre} |`),
  '',
].join('\n');

if (process.argv.includes('--verifier')) {
  const actuel = fs.existsSync(REGISTRE)
    ? fs.readFileSync(REGISTRE, 'utf8')
    : '';
  if (actuel !== registre) manques.push('registre à refaire');
} else {
  fs.writeFileSync(REGISTRE, registre);
}
for (const manque of manques) console.error(manque);
console.log(`${lignes.length} lignes, ${installes.length} paquets installés`);
process.exitCode = manques.length > 0 ? 1 : 0;
