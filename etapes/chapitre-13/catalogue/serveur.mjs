import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname } from 'node:path';

const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
};

createServer(async (requete, reponse) => {
  const { pathname } = new URL(requete.url, 'http://localhost');
  const nom = pathname === '/' ? 'index.html' : pathname.slice(1);
  if (!/^(dist\/([a-z]+\/)*)?[a-z-]+\.(html|js|json)$/.test(nom)) {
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
}).listen(4010, () => console.log('http://localhost:4010'));
