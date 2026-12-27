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
import { placesRestantes } from './inscriptions/regles.ts';
import { ServiceInscriptions } from './inscriptions/service-inscriptions.ts';
import { estSession } from './sessions/gardes.ts';
import type { Session } from './sessions/session.ts';

async function lireCorps(requete: IncomingMessage): Promise<unknown> {
  let texte = '';
  for await (const morceau of requete) texte += morceau;
  try {
    return JSON.parse(texte);
  } catch {
    return undefined;
  }
}

function lireApprenant(corps: unknown): string | undefined {
  return typeof corps === 'object' &&
    corps !== null &&
    'apprenantId' in corps &&
    typeof corps.apprenantId === 'string'
    ? corps.apprenantId
    : undefined;
}

function lireSession(corps: unknown, formationId: string): Session | undefined {
  if (typeof corps !== 'object') return undefined;
  const session = { ...corps, id: crypto.randomUUID(), formationId };
  return estSession(session) && session.fin >= session.debut
    ? session
    : undefined;
}

// Le début de l'adresse choisit le comportement :
// /api répond normalement ; /lente, /panne et /invalide simulent un incident.
export function creerTraitement(): RequestListener {
  const formations = lireListe(formationsJson, estFormation);
  const sessions = new DepotMemoire(lireListe(sessionsJson, estSession));
  const inscriptions = new DepotInscriptionsMemoire(
    lireListe(inscriptionsJson, estInscription),
  );
  const service = new ServiceInscriptions(
    sessions,
    inscriptions,
    { confirmer: async () => {} },
    () => '2027-04-01',
  );

  // Le client reçoit le nombre de places, jamais la liste des inscrits.
  async function decrire(session: Session) {
    const inscrits = await inscriptions.listerPourSession(session.id);
    return { ...session, placesRestantes: placesRestantes(session, inscrits) };
  }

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
    const [, formationId, suite] =
      /^\/formations\/([^/]+)(\/sessions)?$/.exec(route) ?? [];
    if (formationId) {
      const formation = formations.find((f) => f.id === formationId);
      if (!formation) return json(404, { message: 'Formation inconnue' });
      if (requete.method === 'GET' && !suite) return json(200, formation);
      if (requete.method === 'GET') {
        const siennes = (await sessions.lister())
          .filter((s) => s.formationId === formationId)
          .toSorted((a, b) => a.debut.localeCompare(b.debut));
        return json(200, await Promise.all(siennes.map(decrire)));
      }
      if (requete.method === 'POST' && suite) {
        const session = lireSession(await lireCorps(requete), formationId);
        if (!session) return json(400, { message: 'Session incorrecte' });
        await sessions.enregistrer(session);
        return json(201, await decrire(session));
      }
    }
    const [, sessionId] =
      /^\/sessions\/([^/]+)\/inscriptions$/.exec(route) ?? [];
    if (requete.method === 'POST' && sessionId) {
      const apprenantId = lireApprenant(await lireCorps(requete));
      if (apprenantId === undefined) {
        return json(400, { message: 'Le corps attendu est { apprenantId }' });
      }
      const resultat = await service.inscrire(sessionId, apprenantId);
      if (resultat.ok) return json(201, resultat.valeur);
      const motif = resultat.erreur;
      const code = motif === 'session-inconnue' ? 404 : 409;
      return json(code, { message: 'Inscription refusée', motif });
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
