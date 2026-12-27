import { ClientApi } from '../../etapes/chapitre-13/catalogue/src/client/client-api.ts';

const client = new ClientApi('http://localhost:4013/lente/api');
const controleur = new AbortController();
setTimeout(() => controleur.abort(), 300);

try {
  await client.listerFormations(controleur.signal);
} catch (erreur) {
  console.log(erreur instanceof Error ? erreur.name : erreur);
}
