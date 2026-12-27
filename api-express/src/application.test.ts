import type { Server } from 'node:http';
import type { AddressInfo } from 'node:net';
import { afterEach, expect, it, vi } from 'vitest';
import { creerApplication } from './application.ts';
import {
  type DepotFormations,
  DepotFormationsMemoire,
} from './formations/depot.ts';
import type { Formation } from './formations/formation.ts';
import { ServiceFormations } from './formations/service.ts';

const SQL: Formation = {
  id: 'f1',
  titre: 'SQL',
  domaine: 'donnees',
  dureeHeures: 14,
  presentation: 'Interroger une base.',
};
const GIT: Formation = {
  ...SQL,
  id: 'f4',
  titre: 'Git',
  domaine: 'developpement',
};

let serveur: Server;
let journal: string[];

afterEach(() => serveur.close());

async function demander(
  chemin: string,
  depot: DepotFormations = new DepotFormationsMemoire([SQL, GIT]),
) {
  journal = [];
  const service = new ServiceFormations(depot);
  const application = creerApplication(service, (l) => journal.push(l));
  // Le port 0 demande au système un port libre.
  await new Promise<void>((pret) => {
    serveur = application.listen(0, () => pret());
  });
  const { port } = serveur.address() as AddressInfo;
  const reponse = await fetch(`http://localhost:${port}${chemin}`);
  return { statut: reponse.status, corps: await reponse.json() };
}

it('classe les formations par titre', async () => {
  const { statut, corps } = await demander('/api/formations');
  expect(statut).toBe(200);
  expect(corps).toEqual([GIT, SQL]);
});

it('filtre par domaine', async () => {
  const { corps } = await demander('/api/formations?domaine=donnees');
  expect(corps).toEqual([SQL]);
});

it.each([
  ['/api/formations/f9', 404, 'Formation inconnue'],
  ['/api/cuisine', 404, 'Adresse inconnue'],
  ['/api/formations?domaine=cuisine', 400, 'Paramètre invalide'],
  [
    '/api/formations?domaine=donnees&domaine=reseaux',
    400,
    'Paramètre invalide',
  ],
  ['/api/formations/%E0%A4%A', 400, 'Requête invalide'],
])('%s répond %i', async (chemin, statut, message) => {
  expect(await demander(chemin)).toEqual({ statut, corps: { message } });
});

it('ne révèle pas la cause d’une panne', async () => {
  const console = vi.spyOn(globalThis.console, 'error');
  console.mockImplementation(() => {});
  const { statut, corps } = await demander('/api/formations', {
    lister: () => Promise.reject(new Error('mot de passe refusé')),
    trouver: () => Promise.resolve(undefined),
  });

  expect(statut).toBe(500);
  expect(corps).toEqual({ message: 'Erreur interne' });
  expect(console).toHaveBeenCalledOnce();
  console.mockRestore();
});

it('écrit une ligne par requête', async () => {
  await demander('/api/formations/f9');
  expect(journal).toEqual([
    expect.stringMatching(/^GET \/api\/formations\/f9 404 \d+ ms$/),
  ]);
});
