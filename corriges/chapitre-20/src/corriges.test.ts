import type { Server } from 'node:http';
import type { AddressInfo } from 'node:net';
import express, { type Express } from 'express';
import { afterEach, expect, it } from 'vitest';
import { DepotFormationsMemoire } from '../../../api-express/src/formations/depot.ts';
import type { Formation } from '../../../api-express/src/formations/formation.ts';
import { DepotMemoire } from '../../../catalogue/src/commun/depot-memoire.ts';
import { DepotInscriptionsMemoire } from '../../../catalogue/src/inscriptions/depot-inscriptions-memoire.ts';
import { assembler } from './assemblage.ts';
import { numeroter } from './numero.ts';
import { creerRoutesRecherche } from './recherche.ts';

const SQL: Formation = {
  id: 'f1',
  titre: 'Analyser des données avec SQL',
  domaine: 'donnees',
  dureeHeures: 14,
  presentation: 'Interroger une base.',
};
const formations = new DepotFormationsMemoire([SQL]);

let serveur: Server;
afterEach(() => serveur.close());

async function ouvrir(application: Express): Promise<string> {
  await new Promise<void>((pret) => {
    serveur = application.listen(0, () => pret());
  });
  return `http://localhost:${(serveur.address() as AddressInfo).port}`;
}

it.each([
  ['DONNEES', 1],
  ['git', 0],
  ['', 1],
])('cherche « %s »', async (q, nombre) => {
  const base = await ouvrir(
    express().use('/formations', creerRoutesRecherche(formations)),
  );
  const reponse = await fetch(`${base}/formations?q=${q}`);
  expect(await reponse.json()).toHaveLength(nombre);
});

it('donne un numéro différent à chaque demande', async () => {
  const base = await ouvrir(express().use(numeroter));
  const numeros = await Promise.all(
    [1, 2].map(async () => (await fetch(base)).headers.get('X-Request-Id')),
  );
  expect(new Set(numeros).size).toBe(2);
});

it('assemble formations et inscriptions', async () => {
  const debut = '2027-05-24';
  const session = {
    id: 's6',
    formationId: 'f1',
    debut,
    fin: debut,
    capacite: 1,
    formateurId: 'p1',
  };
  const base = await ouvrir(
    assembler({
      formations,
      sessions: new DepotMemoire([session]),
      inscriptions: new DepotInscriptionsMemoire([]),
      notificateur: { confirmer: async () => {} },
      horloge: () => '2027-04-01',
    }),
  );
  const inscrire = (id: string, apprenantId: string) =>
    fetch(`${base}/api/sessions/${id}/inscriptions`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ apprenantId }),
    }).then((r) => r.status);

  expect(await inscrire('s6', 'a1')).toBe(201);
  expect(await inscrire('s6', 'a2')).toBe(409);
  expect(await inscrire('s9', 'a2')).toBe(404);
  expect(await inscrire('s6', '')).toBe(400);
});
