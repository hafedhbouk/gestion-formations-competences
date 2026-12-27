import * as z from 'zod';
import { creerApplication } from './application.ts';
import { DepotFormationsMemoire } from './formations/depot.ts';
import donnees from './formations/formations.json' with { type: 'json' };
import { schemaFormation } from './formations/formation.ts';
import { ServiceFormations } from './formations/service.ts';

const port = z.coerce.number().int().default(4020).parse(process.env['PORT']);

const formations = z.array(schemaFormation).parse(donnees);
const depot = new DepotFormationsMemoire(formations);
const service = new ServiceFormations(depot);
const application = creerApplication(service, console.log);

const serveur = application.listen(port, (erreur) => {
  if (erreur) throw erreur;
  console.log(`API disponible sur http://localhost:${port}/api/etat`);
});

for (const signal of ['SIGINT', 'SIGTERM'] as const) {
  process.once(signal, () => {
    console.log('Arrêt demandé, fin des réponses en cours.');
    serveur.close();
  });
}
