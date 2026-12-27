import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname } from 'node:path';

const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.webp': 'image/webp',
  '.jpg': 'image/jpeg',
};

const serveur = createServer(async (requete, reponse) => {
  const { pathname } = new URL(requete.url, 'http://localhost');
  const nom = pathname.slice(1);
  if (!/^[a-z-]+\.(html|css|js|webp|jpg)$/.test(nom)) {
    reponse.writeHead(404).end();
    return;
  }
  try {
    const contenu = await readFile(new URL(nom, import.meta.url));
    reponse.writeHead(200, { 'Content-Type': TYPES[extname(nom)] });
    reponse.end(contenu);
  } catch {
    reponse.writeHead(404).end();
  }
});

serveur.listen(4009, () => {
  console.log("Pages de l'atelier : http://localhost:4009/corrige.html");
});
