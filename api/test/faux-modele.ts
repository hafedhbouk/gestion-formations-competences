import { createServer, type ServerResponse } from 'node:http';
import type { AddressInfo } from 'node:net';
import { text } from 'node:stream/consumers';
import type { ReglagesModele } from '../src/modele/modele.service.js';

type Suite = (reponse: ServerResponse) => void | Promise<void>;

// Un service compatible, sans modèle : chaque essai choisit la réponse.
export async function ouvrirFauxModele() {
  const demandes: { messages: { content: string }[] }[] = [];
  let suite: Suite = (r) => void r.writeHead(500).end();

  const serveur = createServer(async (requete, reponse) => {
    demandes.push(JSON.parse(await text(requete)));
    await suite(reponse);
  });
  await new Promise<void>((pret) => serveur.listen(0, pret));
  const { port } = serveur.address() as AddressInfo;

  const reglages: ReglagesModele = {
    url: `http://localhost:${port}/v1`,
    cle: 'cle-d-essai',
    nom: 'faux',
    delaiMs: 500,
  };
  return {
    reglages,
    demandes,
    repondre: (s: Suite) => (suite = s),
    fermer: () => {
      serveur.closeAllConnections();
      serveur.close();
    },
  };
}

const envoyer = (reponse: ServerResponse, donnees: unknown) =>
  reponse.write(`data: ${JSON.stringify(donnees)}\n\n`);

// Dicte le texte par morceaux de sept caractères, comme des jetons.
export function dicter(texte: string, raison = 'stop'): Suite {
  return (reponse) => {
    reponse.writeHead(200, { 'Content-Type': 'text/event-stream' });
    for (const content of texte.match(/.{1,7}/gsu) ?? []) {
      envoyer(reponse, { choices: [{ delta: { content } }] });
    }
    envoyer(reponse, { choices: [{ delta: {}, finish_reason: raison }] });
    reponse.end('data: [DONE]\n\n');
  };
}

export const enListe = (...competences: string[]) =>
  dicter(JSON.stringify({ competences }));
