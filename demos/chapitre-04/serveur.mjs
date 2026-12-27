import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname } from 'node:path';
import { pathToFileURL } from 'node:url';

const PAGES = new URL('../../pages/', import.meta.url);
const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.jpg': 'image/jpeg',
};
const PLACES = { s2: 0, s3: 5, s4: 12 };
const LIMITE = 10_000;

export function controler(champs) {
  const erreurs = [];
  const valeur = (nom) => (champs.get(nom) ?? '').trim();
  if (!(valeur('session') in PLACES)) erreurs.push('Choisissez une session.');
  if (!valeur('prenom')) erreurs.push('Le prénom est obligatoire.');
  if (!valeur('nom')) erreurs.push('Le nom est obligatoire.');
  if (!/^[^\s@]+@[^\s@]+$/.test(valeur('courriel'))) {
    erreurs.push('L\'adresse électronique est incorrecte.');
  }
  if (valeur('objectif').length > 500) erreurs.push('Objectif trop long.');
  return erreurs;
}

async function lireCorps(requete) {
  const morceaux = [];
  let taille = 0;
  for await (const morceau of requete) {
    taille += morceau.length;
    if (taille > LIMITE) return null;
    morceaux.push(morceau);
  }
  return Buffer.concat(morceaux).toString('utf8');
}

function repondre(reponse, code, texte) {
  reponse.writeHead(code, { 'Content-Type': 'text/plain; charset=utf-8' });
  reponse.end(`${texte}\n`);
}

export function creerServeur() {
  return createServer(async (requete, reponse) => {
    const { pathname } = new URL(requete.url, 'http://localhost');
    if (requete.method === 'POST' && pathname === '/inscriptions') {
      const corps = await lireCorps(requete);
      if (corps === null) return repondre(reponse, 413, 'Demande trop longue.');
      const champs = new URLSearchParams(corps);
      const erreurs = controler(champs);
      if (erreurs.length) return repondre(reponse, 400, erreurs.join('\n'));
      if (PLACES[champs.get('session')] === 0) {
        return repondre(reponse, 409, 'Session complète.');
      }
      return repondre(reponse, 201, `Demande reçue :\n${corps}`);
    }
    // Seuls les pages, les styles et les images sont servis.
    const nom = pathname === '/' ? 'index.html' : pathname.slice(1);
    if (!/^((images|css)\/)?[a-z0-9-]+\.(html|css|svg|webp|jpg)$/.test(nom)) {
      return repondre(reponse, 404, 'Page introuvable.');
    }
    try {
      const contenu = await readFile(new URL(nom, PAGES));
      reponse.writeHead(200, { 'Content-Type': TYPES[extname(nom)] });
      reponse.end(contenu);
    } catch {
      repondre(reponse, 404, 'Page introuvable.');
    }
  });
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  creerServeur().listen(4000, () => {
    console.log('Pages du chapitre 4 : http://localhost:4000');
  });
}
