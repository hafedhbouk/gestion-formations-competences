import { http, HttpResponse } from 'msw/http';
import type { Acces, Compte } from '@centre/contrats/compte';
import type { MonInscription } from '@centre/contrats/inscription';
import { setupServer } from 'msw/node';
import type { Formation } from '@centre/contrats/formation';
import type { SessionProposee } from '@centre/contrats/session';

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
  {
    id: 's2',
    formationId: 'f1',
    debut: '2099-03-15',
    fin: '2099-03-16',
    capacite: 5,
    placesRestantes: 0,
  },
  {
    id: 's3',
    formationId: 'f1',
    debut: '2099-04-12',
    fin: '2099-04-13',
    capacite: 12,
    placesRestantes: 5,
  },
];

export const AMINA: Compte = {
  id: 'a1',
  nom: 'Amina Trabelsi',
  courriel: 'a1@centre.example',
  role: 'apprenant',
};
export const INES: Compte = {
  id: 'u3',
  nom: 'Ines Dridi',
  courriel: 'u3@centre.example',
  role: 'administrateur',
};

export const acces = (compte: Compte, jeton = 'jeton'): Acces => ({
  jeton,
  compte,
});

const MIENNES: MonInscription[] = [
  {
    id: 'i5',
    statut: 'active',
    rang: null,
    session: {
      id: 's3',
      debut: '2099-04-12',
      fin: '2099-04-13',
      formation: { id: 'f1', titre: 'Analyser des données avec SQL' },
    },
  },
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
    HttpResponse.json(
      { id: 'i1', sessionId: 's3', apprenantId: 'a1', statut: 'active' },
      { status: 201 },
    ),
  ),
  http.post(`${API}/sessions/:id/attente`, () =>
    HttpResponse.json(
      { id: 'i2', sessionId: 's2', apprenantId: 'a1', statut: 'en_attente' },
      { status: 201 },
    ),
  ),
  http.post(`${API}/connexion`, () =>
    HttpResponse.json(acces(AMINA), { status: 201 }),
  ),
  http.delete(
    `${API}/connexion`,
    () => new HttpResponse(null, { status: 204 }),
  ),
  http.get(`${API}/utilisateurs/moi/inscriptions`, () =>
    HttpResponse.json(MIENNES),
  ),
  http.get(`${API}/utilisateurs/moi/competences`, () => HttpResponse.json([])),
  http.get(`${API}/utilisateurs`, () => HttpResponse.json([AMINA, INES])),
);
