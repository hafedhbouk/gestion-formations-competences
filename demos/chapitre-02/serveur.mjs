// Serveur de démonstration du chapitre 2. Il sert à observer HTTP,
// pas à construire l'application : le chapitre 20 reprendra ce sujet.
import { createHash, randomUUID } from 'node:crypto';
import { createServer } from 'node:http';
import { pathToFileURL } from 'node:url';
import { creerDonnees } from './donnees.mjs';

const PAGE = `<!doctype html>
<html lang="fr">
<head>
<meta charset="utf-8"><title>Catalogue</title>
<link rel="icon" href="data:,">
<link rel="stylesheet" href="/style.css">
</head>
<body>
<h1>Catalogue des formations</h1>
<ul id="catalogue"></ul>
<script src="/catalogue.js"></script>
</body>
</html>
`;
const STYLE = 'body { font-family: sans-serif; margin: 2rem; }\n';
const SCRIPT = `fetch('/api/formations')
  .then((reponse) => reponse.json())
  .then((formations) => {
    for (const formation of formations) {
      const ligne = document.createElement('li');
      ligne.textContent = formation.titre;
      document.querySelector('#catalogue').append(ligne);
    }
  });
`;

export function creerServeur() {
  const { formations, sessions } = creerDonnees();

  return createServer(async (requete, reponse) => {
    reponse.sendDate = false;
    const url = new URL(requete.url, 'http://localhost');
    const route = `${requete.method} ${url.pathname}`;

    const json = (code, valeur, entetes = {}) => {
      reponse.writeHead(code, {
        'Content-Type': 'application/json; charset=utf-8',
        ...entetes,
      });
      reponse.end(JSON.stringify(valeur));
    };

    if (route === 'GET /') {
      reponse.writeHead(200, {
        'Content-Type': 'text/html; charset=utf-8',
        'Cache-Control': 'no-cache',
      });
      return reponse.end(PAGE);
    }
    if (route === 'GET /catalogue.js') {
      reponse.writeHead(200, {
        'Content-Type': 'text/javascript; charset=utf-8',
        'Cache-Control': 'no-cache',
      });
      return reponse.end(SCRIPT);
    }
    if (route === 'GET /style.css') {
      const empreinte = createHash('sha256').update(STYLE).digest('hex');
      const etag = `"${empreinte.slice(0, 8)}"`;
      const entetes = { 'Cache-Control': 'max-age=60', ETag: etag };
      if (requete.headers['if-none-match'] === etag) {
        reponse.writeHead(304, entetes);
        return reponse.end();
      }
      entetes['Content-Type'] = 'text/css; charset=utf-8';
      reponse.writeHead(200, entetes);
      return reponse.end(STYLE);
    }
    if (route === 'GET /ancien-catalogue') {
      reponse.writeHead(301, { Location: '/' });
      return reponse.end();
    }
    if (route === 'POST /connexion') {
      reponse.writeHead(204, {
        'Set-Cookie':
          `session=${randomUUID()}; Max-Age=1800; Path=/; ` +
          'Secure; HttpOnly; SameSite=Lax',
      });
      return reponse.end();
    }
    if (route === 'GET /api/formations') {
      const domaine = url.searchParams.get('domaine');
      return json(
        200,
        formations.filter((f) => !domaine || f.domaine === domaine),
      );
    }
    if (route === 'POST /api/formations') {
      let texte = '';
      for await (const morceau of requete) texte += morceau;
      let corps;
      try {
        corps = JSON.parse(texte);
      } catch {
        return json(400, { message: 'Le corps doit être du JSON valide' });
      }
      const formation = { id: randomUUID(), ...corps };
      formations.push(formation);
      return json(201, formation, {
        Location: `/api/formations/${formation.id}`,
      });
    }
    const [, id] = url.pathname.match(/^\/api\/formations\/([^/]+)$/) ?? [];
    if (id && requete.method === 'GET') {
      const formation = formations.find((f) => f.id === id);
      return formation
        ? json(200, formation)
        : json(404, { message: 'Formation introuvable' });
    }
    const [, idSession] =
      url.pathname.match(/^\/api\/sessions\/([^/]+)\/inscriptions$/) ?? [];
    if (idSession && requete.method === 'POST') {
      const session = sessions.find((s) => s.id === idSession);
      if (!session) return json(404, { message: 'Session introuvable' });
      if (session.inscriptions >= session.capacite) {
        return json(409, { message: 'Session complète' });
      }
      session.inscriptions += 1;
      return json(201, { sessionId: session.id, statut: 'active' });
    }
    return json(404, { message: 'Adresse inconnue' });
  });
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  creerServeur().listen(4000, () => {
    console.log('Démonstration : http://localhost:4000');
  });
}
