import { createServer } from 'node:http';
import type { AddressInfo } from 'node:net';
import { text } from 'node:stream/consumers';
import {
  DIMENSION,
  type ReglagesVecteurs,
} from '../src/documents/vecteurs.service.js';
import { normaliser } from '../src/visees/rapprocher.js';

// Chaque mot allume une case : deux textes qui partagent des mots sont
// proches. Assez pour essayer le programme, pas pour juger un modèle.
function vecteur(texte: string): number[] {
  const cases = Array<number>(DIMENSION).fill(0);
  cases[0] = 0.01;
  for (const mot of normaliser(texte).match(/[a-z]{4,}/g) ?? []) {
    let code = 7;
    for (const lettre of mot) {
      code = (code * 31 + lettre.charCodeAt(0)) % (DIMENSION - 1);
    }
    cases[code + 1] = 1;
  }
  return cases;
}

export async function ouvrirFauxVecteurs() {
  let statut = 200;
  const serveur = createServer(async (requete, reponse) => {
    const { input } = JSON.parse(await text(requete)) as { input: string[] };
    const data = input.map((t, index) => ({ index, embedding: vecteur(t) }));
    reponse.writeHead(statut, { 'Content-Type': 'application/json' });
    // Dans le désordre : le service ne promet pas l'ordre.
    reponse.end(JSON.stringify({ data: data.toReversed() }));
  });
  await new Promise<void>((pret) => serveur.listen(0, pret));
  const { port } = serveur.address() as AddressInfo;
  const reglages: ReglagesVecteurs = {
    url: `http://localhost:${port}/v1`,
    cle: '',
    nom: 'faux',
    delaiMs: 2_000,
    distanceMax: 0.95,
  };
  return {
    reglages,
    repondre: (s: number) => (statut = s),
    fermer: () => {
      serveur.closeAllConnections();
      serveur.close();
    },
  };
}
