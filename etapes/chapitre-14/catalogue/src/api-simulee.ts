import {
  createServer,
  type IncomingMessage,
  type RequestListener,
  type Server,
} from 'node:http';
import { setTimeout as attendre } from 'node:timers/promises';
import formationsJson from './donnees/formations.json' with { type: 'json' };
import inscriptionsJson from './donnees/inscriptions.json' with { type: 'json' };
import sessionsJson from './donnees/sessions.json' with { type: 'json' };
import { DepotMemoire } from './commun/depot-memoire.ts';
import { lireListe } from './commun/lecture.ts';
import { estFormation } from './formations/gardes.ts';
import { DepotInscriptionsMemoire } from './inscriptions/depot-inscriptions-memoire.ts';
import { estInscription } from './inscriptions/gardes.ts';
import { ServiceInscriptions } from './inscriptions/service-inscriptions.ts';
import { estSession } from './sessions/gardes.ts';

async function lireApprenant(requete: IncomingMessage): Promise<string> {
  let texte = '';
  for await (const morceau of requete) texte += morceau;
  const corps: unknown = JSON.parse(texte);
  if (
    typeof corps === 'object' &&
    corps !== null &&
    'apprenantId' in corps &&
    typeof corps.apprenantId === 'string'
  )
    return corps.apprenantId;
  throw new SyntaxError('apprenantId attendu');
}

// Le début de l'adresse choisit le comportement :
// /api répond normalement ; /lente, /panne et /invalide simulent un incident.
export function creerTraitement(): RequestListener {
  const formations = lireListe(formationsJson, estFormation);
  const sessions = lireListe(sessionsJson, estSession);
  const service = new ServiceInscriptions(
    new DepotMemoire(sessions),
    new DepotInscriptionsMemoire(lireListe(inscriptionsJson, estInscription)),
    { confirmer: async () => {} },
    () => '2027-04-01',
  );

  return async (requete, reponse) => {
    const json = (code: number, valeur: unknown): void => {
      reponse.writeHead(code, {
        'Content-Type': 'application/json; charset=utf-8',
      });
      reponse.end(JSON.stringify(valeur));
    };
    const { pathname } = new URL(requete.url ?? '/', 'http://localhost');
    const [, cas, route = ''] =
      /^(?:\/(lente|panne|invalide))?\/api(\/.*)$/.exec(pathname) ?? [];

    if (cas === 'lente') await attendre(2_000);
    if (cas === 'panne') return json(503, { message: 'Maintenance' });
    if (cas === 'invalide') {
      reponse.writeHead(200, { 'Content-Type': 'text/html' });
      reponse.end('<h1>Bienvenue</h1>');
      return;
    }

    if (requete.method === 'GET' && route === '/formations') {
      return json(200, formations);
    }
    const [, formationId] =
      /^\/formations\/([^/]+)\/sessions$/.exec(route) ?? [];
    if (requete.method === 'GET' && formationId) {
      return json(
        200,
        sessions.filter((s) => s.formationId === formationId),
      );
    }
    const [, sessionId] =
      /^\/sessions\/([^/]+)\/inscriptions$/.exec(route) ?? [];
    if (requete.method === 'POST' && sessionId) {
      try {
        const apprenantId = await lireApprenant(requete);
        const resultat = await service.inscrire(sessionId, apprenantId);
        if (resultat.ok) return json(201, resultat.valeur);
        const motif = resultat.erreur;
        const code = motif === 'session-inconnue' ? 404 : 409;
        return json(code, { message: 'Inscription refusée', motif });
      } catch (erreur) {
        if (!(erreur instanceof SyntaxError)) throw erreur;
        return json(400, { message: 'Le corps attendu est { apprenantId }' });
      }
    }
    return json(404, { message: 'Adresse inconnue' });
  };
}

export function creerApi(): Server {
  return createServer(creerTraitement());
}

if (import.meta.main) {
  creerApi().listen(4013, () => console.log('http://localhost:4013/api'));
}
