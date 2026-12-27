import { ClientApi } from '../../etapes/chapitre-13/catalogue/src/client/client-api.ts';

const client = new ClientApi('http://localhost:4013/api', 1_000);
const enPanne = new ClientApi('http://localhost:4013/panne/api', 1_000);

const [formations, sessions] = await Promise.allSettled([
  client.listerFormations(),
  enPanne.listerSessions('f1'),
]);

console.log(formations.status, sessions.status);
if (formations.status === 'fulfilled') {
  console.log(`${formations.value.length} formations affichées`);
}
if (sessions.status === 'rejected') {
  console.log(`Sessions indisponibles : ${sessions.reason.message}`);
}
