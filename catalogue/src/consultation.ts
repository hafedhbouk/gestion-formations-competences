import { ClientApi } from './client/client-api.ts';
import { expliquerRefus } from './client/refus.ts';

const cas = process.argv[2] ?? '';
const client = new ClientApi(`http://localhost:4013${cas}/api`, 1_000);

try {
  const formations = await client.listerFormations();
  console.log(`${formations.length} formations reçues`);

  for (const apprenantId of ['a20', 'a20']) {
    const resultat = await client.inscrire('s3', apprenantId);
    console.log(
      resultat.ok
        ? `${apprenantId} est inscrit`
        : expliquerRefus(resultat.erreur),
    );
  }
} catch (erreur) {
  if (!(erreur instanceof Error)) throw erreur;
  console.error(`${erreur.name} : ${erreur.message}`);
  process.exitCode = 1;
}
