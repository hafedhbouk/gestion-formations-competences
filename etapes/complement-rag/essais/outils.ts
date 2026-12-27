import { randomUUID } from 'node:crypto';
import AxeBuilder from '@axe-core/playwright';
import {
  type APIRequestContext,
  expect,
  type Page,
  test as base,
} from '@playwright/test';

export const MOT_DE_PASSE = 'demonstration seulement';

type Personne = { nom: string; courriel: string };
type Session = { titre: string; formationId: string; sessionId: string };

// Une date à venir, au format de l'API.
export const dans = (jours: number) =>
  new Date(Date.now() + jours * 86_400_000).toISOString().slice(0, 10);

// Les préparations passent par l'API : une erreur les arrête aussitôt.
async function envoyer(
  api: APIRequestContext,
  chemin: string,
  data?: unknown,
  jeton?: string,
) {
  const headers = { Authorization: `Bearer ${jeton ?? ''}` };
  const reponse = await api.post(`/api${chemin}`, { data, headers });
  if (!reponse.ok()) throw new Error(`${chemin} : ${await reponse.text()}`);
  return reponse.json();
}

export async function demanderJeton(api: APIRequestContext, courriel: string) {
  const identifiants = { courriel, motDePasse: MOT_DE_PASSE };
  const { jeton } = await envoyer(api, '/connexion', identifiants);
  return jeton as string;
}

export async function creerApprenant(
  api: APIRequestContext,
): Promise<Personne> {
  const cle = randomUUID().slice(0, 8);
  const personne = { nom: `Essai ${cle}`, courriel: `${cle}@essai.example` };
  await envoyer(api, '/utilisateurs', {
    ...personne,
    motDePasse: MOT_DE_PASSE,
  });
  return personne;
}

export async function inscrire(
  api: APIRequestContext,
  { courriel }: Personne,
  sessionId: string,
) {
  const jeton = await demanderJeton(api, courriel);
  await envoyer(api, `/sessions/${sessionId}/inscriptions`, undefined, jeton);
}

// Annule la seule inscription d'une personne créée par un essai.
export async function annuler(api: APIRequestContext, { courriel }: Personne) {
  const jeton = await demanderJeton(api, courriel);
  const headers = { Authorization: `Bearer ${jeton}` };
  const miennes = await api.get('/api/utilisateurs/moi/inscriptions', {
    headers,
  });
  const [{ id }] = await miennes.json();
  const data = { statut: 'annulee' };
  const reponse = await api.patch(`/api/inscriptions/${id}`, { data, headers });
  if (!reponse.ok()) throw new Error(await reponse.text());
}

// Une formation et sa session, que personne d'autre n'utilise.
export async function ouvrirSession(
  api: APIRequestContext,
  capacite: number,
): Promise<Session> {
  const jeton = await demanderJeton(api, 'u1@centre.example');
  const titre = `Formation ${randomUUID().slice(0, 8)}`;
  const formation = {
    titre,
    domaine: 'reseaux',
    dureeHeures: 7,
    presentation: 'Créée par un essai.',
  };
  const { id } = await envoyer(api, '/formations', formation, jeton);
  const session = { debut: dans(40), fin: dans(41), capacite };
  const chemin = `/formations/${id}/sessions`;
  const ouverte = await envoyer(api, chemin, session, jeton);
  return { titre, formationId: id, sessionId: ouverte.id };
}

// Le cookie reçu ici sert ensuite à la page, comme après une connexion.
export async function arriver(page: Page, courriel: string, adresse: string) {
  await demanderJeton(page.request, courriel);
  await page.goto(adresse);
}

const REGLES = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'];

export async function controler(page: Page) {
  const { violations } = await new AxeBuilder({ page })
    .withTags(REGLES)
    .analyze();
  const constats = violations.map(
    ({ id, nodes }) => `${id} : ${nodes.map((n) => n.target).join(', ')}`,
  );
  expect(constats).toEqual([]);
}

type Fixtures = { apprenant: Personne; session: Session };

export const test = base.extend<Fixtures>({
  apprenant: async ({ playwright, baseURL }, use) => {
    const api = await playwright.request.newContext({ baseURL: baseURL! });
    await use(await creerApprenant(api));
    await api.dispose();
  },
  session: async ({ playwright, baseURL }, use) => {
    const api = await playwright.request.newContext({ baseURL: baseURL! });
    await use(await ouvrirSession(api, 1));
    await api.dispose();
  },
});
export { expect } from '@playwright/test';
