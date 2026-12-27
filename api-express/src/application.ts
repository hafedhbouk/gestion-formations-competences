import express, { type Express } from 'express';
import { creerRoutesFormations } from './formations/routes.ts';
import type { ServiceFormations } from './formations/service.ts';
import { routeInconnue, traiterErreur } from './http/erreurs.ts';
import { creerJournal, type Ecrire } from './http/journal.ts';

export function creerApplication(
  service: ServiceFormations,
  ecrire: Ecrire,
): Express {
  const application = express();
  application.disable('x-powered-by');

  application.use(creerJournal(ecrire));
  application.get('/api/etat', (_requete, reponse) => {
    reponse.json({ etat: 'disponible' });
  });
  application.use('/api/formations', creerRoutesFormations(service));
  application.use(routeInconnue);
  application.use(traiterErreur);

  return application;
}
