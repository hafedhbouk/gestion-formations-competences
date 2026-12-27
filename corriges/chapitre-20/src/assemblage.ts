import express, { type Express, Router } from 'express';
import * as z from 'zod';
import type { Depot } from '../../../catalogue/src/commun/depot.ts';
import type { Horloge } from '../../../catalogue/src/commun/horloge.ts';
import type { DepotInscriptions } from '../../../catalogue/src/inscriptions/depot-inscriptions.ts';
import type { Notificateur } from '../../../catalogue/src/inscriptions/notificateur.ts';
import { ServiceInscriptions } from '../../../catalogue/src/inscriptions/service-inscriptions.ts';
import type { Session } from '../../../catalogue/src/sessions/session.ts';
import type { DepotFormations } from '../../../api-express/src/formations/depot.ts';
import { creerRoutesFormations } from '../../../api-express/src/formations/routes.ts';
import { ServiceFormations } from '../../../api-express/src/formations/service.ts';
import {
  routeInconnue,
  traiterErreur,
} from '../../../api-express/src/http/erreurs.ts';

const schemaDemande = z.object({ apprenantId: z.string().min(1) });

function creerRoutesInscriptions(service: ServiceInscriptions): Router {
  const routes = Router();
  routes.post('/:id/inscriptions', async (requete, reponse) => {
    const { apprenantId } = schemaDemande.parse(requete.body);
    const resultat = await service.inscrire(requete.params.id, apprenantId);
    if (resultat.ok) return reponse.status(201).json(resultat.valeur);

    const code = resultat.erreur === 'session-inconnue' ? 404 : 409;
    return reponse.status(code).json({ motif: resultat.erreur });
  });
  return routes;
}

export type Moyens = {
  formations: DepotFormations;
  sessions: Depot<Session>;
  inscriptions: DepotInscriptions;
  notificateur: Notificateur;
  horloge: Horloge;
};

// Chaque sujet ajoute ici ses objets, dans l'ordre de leurs besoins.
export function assembler(moyens: Moyens): Express {
  const formations = new ServiceFormations(moyens.formations);
  const inscriptions = new ServiceInscriptions(
    moyens.sessions,
    moyens.inscriptions,
    moyens.notificateur,
    moyens.horloge,
  );

  const application = express();
  application.use(express.json());
  application.use('/api/formations', creerRoutesFormations(formations));
  application.use('/api/sessions', creerRoutesInscriptions(inscriptions));
  application.use(routeInconnue);
  application.use(traiterErreur);
  return application;
}
