import { http, HttpResponse } from 'msw/http';
import { setupServer } from 'msw/node';
import type { Formation } from '../formations/formation.ts';
import type { SessionProposee } from '../sessions/session.ts';

export const API = 'http://localhost/api';

const FORMATIONS: Formation[] = [
  {
    id: 'f1',
    titre: 'Analyser des données avec SQL',
    domaine: 'donnees',
    dureeHeures: 14,
    presentation: 'Interroger une base.',
  },
  {
    id: 'f4',
    titre: 'Versionner un projet avec Git',
    domaine: 'developpement',
    dureeHeures: 7,
    presentation: 'Enregistrer et relire.',
  },
];

const SESSIONS: SessionProposee[] = [
  { id: 's2', debut: '2027-03-15', fin: '2027-03-16', placesRestantes: 0 },
  { id: 's3', debut: '2027-04-12', fin: '2027-04-13', placesRestantes: 5 },
];

export const serveur = setupServer(
  http.get(`${API}/formations`, () => HttpResponse.json(FORMATIONS)),
  http.get(`${API}/formations/:id`, ({ params }) => {
    const formation = FORMATIONS.find((f) => f.id === params['id']);
    return formation
      ? HttpResponse.json(formation)
      : HttpResponse.json({ message: 'Inconnue' }, { status: 404 });
  }),
  http.get(`${API}/formations/:id/sessions`, () => HttpResponse.json(SESSIONS)),
  http.post(`${API}/sessions/:id/inscriptions`, () =>
    HttpResponse.json({ id: 'i1' }, { status: 201 }),
  ),
);
