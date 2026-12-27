import { Router } from 'express';
import * as z from 'zod';
import { schemaDomaine } from './formation.ts';
import type { ServiceFormations } from './service.ts';

const schemaFiltre = z.object({ domaine: schemaDomaine.optional() });

export function creerRoutesFormations(service: ServiceFormations): Router {
  const routes = Router();

  routes.get('/', async (requete, reponse) => {
    const { domaine } = schemaFiltre.parse(requete.query);
    reponse.json(await service.lister(domaine));
  });

  routes.get('/:id', async (requete, reponse) => {
    reponse.json(await service.trouver(requete.params.id));
  });

  return routes;
}
