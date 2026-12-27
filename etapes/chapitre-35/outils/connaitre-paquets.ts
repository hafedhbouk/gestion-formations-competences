// Usage : node outils/connaitre-paquets.ts zod nom-propose
// Interroge le registre npm sans rien installer.
type Fiche = {
  time: Record<string, string>;
  'dist-tags': { latest: string };
  versions: Record<string, { license?: string; scripts?: object }>;
};

const SCRIPTS = ['preinstall', 'install', 'postinstall'];
let absents = 0;

for (const nom of process.argv.slice(2)) {
  const chemin = nom.replace('/', '%2f');
  const reponse = await fetch(`https://registry.npmjs.org/${chemin}`);
  if (reponse.status === 404) {
    console.log(`${nom} : ABSENT du registre`);
    absents += 1;
    continue;
  }
  if (!reponse.ok) throw new Error(`${nom} : ${reponse.status}`);
  const fiche = (await reponse.json()) as Fiche;
  const derniere = fiche['dist-tags'].latest;
  const version = fiche.versions[derniere];
  const jour = (instant?: string) => instant?.slice(0, 10) ?? '?';
  const script = SCRIPTS.some((s) => s in (version?.scripts ?? {}));
  console.log(
    `${nom} : ${derniere} du ${jour(fiche.time[derniere])}, ` +
      `créé le ${jour(fiche.time['created'])}, ` +
      `licence ${version?.license ?? 'non déclarée'}` +
      (script ? ", SCRIPT à l'installation" : ''),
  );
}
process.exitCode = absents > 0 ? 1 : 0;
