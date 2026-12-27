import { createServer } from 'node:http';

const FORMATIONS = [
  { id: 'f1', titre: 'Analyser des données avec SQL' },
  { id: 'f4', titre: 'Versionner un projet avec Git' },
];

const serveur = createServer((requete, reponse) => {
  const { pathname } = new URL(requete.url ?? '/', 'http://localhost');
  const id = /^\/api\/formations\/([^/]+)$/.exec(pathname)?.[1];
  const formation = FORMATIONS.find((f) => f.id === id);

  let code = 404;
  let corps: unknown = { message: 'Adresse inconnue' };
  if (requete.method === 'GET' && pathname === '/api/formations') {
    [code, corps] = [200, FORMATIONS];
  } else if (requete.method === 'GET' && formation) {
    [code, corps] = [200, formation];
  }

  reponse.writeHead(code, { 'Content-Type': 'application/json' });
  reponse.end(JSON.stringify(corps));
});

serveur.listen(4021, () => {
  console.log('http://localhost:4021/api/formations');
});
