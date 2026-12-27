import { Router } from 'express';
import * as z from 'zod';
import type { DepotFormations } from '../../../api-express/src/formations/depot.ts';
import {
  type Domaine,
  type Formation,
  schemaDomaine,
} from '../../../api-express/src/formations/formation.ts';

export type Filtres = { domaine?: Domaine | undefined; q?: string | undefined };

const schemaFiltres = z.object({
  domaine: schemaDomaine.optional(),
  q: z.string().trim().max(100).optional(),
});

function simplifier(texte: string): string {
  return texte.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
}

export async function rechercher(
  depot: DepotFormations,
  { domaine, q = '' }: Filtres,
): Promise<Formation[]> {
  const cherche = simplifier(q);
  const formations = await depot.lister();
  return formations.filter(
    (f) =>
      (domaine === undefined || f.domaine === domaine) &&
      simplifier(f.titre).includes(cherche),
  );
}

export function creerRoutesRecherche(depot: DepotFormations): Router {
  const routes = Router();
  routes.get('/', async (requete, reponse) => {
    const filtres = schemaFiltres.parse(requete.query);
    reponse.json(await rechercher(depot, filtres));
  });
  return routes;
}
