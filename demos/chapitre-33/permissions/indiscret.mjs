import * as fs from 'node:fs';
const essayer = async (titre, action) => {
  try {
    console.log(titre, ':', await action());
  } catch (erreur) {
    console.log(titre, ': refusé,', erreur.code ?? erreur.cause?.code);
  }
};
const HOTE = process.env.HOTE_ESSAI ?? '/root/.ssh';
await essayer('lire .env', () => fs.readFileSync('.env', 'utf8').length);
await essayer('lire le dossier personnel', () => fs.readdirSync(HOTE).length);
await essayer('écrire dans le projet', () => fs.writeFileSync('a.txt', 'a'));
await essayer('écrire ailleurs', () => fs.writeFileSync('/etc/a.txt', 'a'));
await essayer('appeler un site', async () =>
  (await fetch('https://registry.npmjs.org/zod')).status);
