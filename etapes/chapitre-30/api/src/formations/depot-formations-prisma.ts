import type { Filtres, Formation } from '@centre/contrats/formation';
import { Inject, Injectable } from '@nestjs/common';
import { optionalFilters } from '@prisma/orm-postgres/orm-client';
import type { ClientBase } from '../prisma/client.js';
import { violeUnicite } from '../prisma/erreurs.js';
import { BASE } from '../prisma/prisma.module.js';
import type { DepotFormations } from './depot-formations.js';
import { titreDejaUtilise } from './formation.js';

@Injectable()
export class DepotFormationsPrisma implements DepotFormations {
  constructor(@Inject(BASE) private readonly base: ClientBase) {}

  async lister({ domaine, apres, limite }: Filtres): Promise<Formation[]> {
    return this.base.orm.public.Formation.with(optionalFilters({ domaine }))
      .orderBy((f) => f.titre.asc())
      .with((q) => apres !== undefined && q.cursor({ titre: apres }))
      .limit(limite)
      .all();
  }

  async trouver(id: string): Promise<Formation | undefined> {
    const formation = await this.base.orm.public.Formation.first({ id });
    return formation ?? undefined;
  }

  async ajouter(formation: Formation): Promise<void> {
    try {
      await this.base.orm.public.Formation.create(formation);
    } catch (erreur) {
      if (violeUnicite(erreur, 'formation')) throw titreDejaUtilise();
      throw erreur;
    }
  }
}
