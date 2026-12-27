import { randomUUID } from 'node:crypto';
import { Inject, Injectable } from '@nestjs/common';
import { DEPOT_FORMATIONS, type DepotFormations } from './depot-formations.js';
import type { Domaine, Formation, NouvelleFormation } from './formation.js';

@Injectable()
export class FormationsService {
  constructor(
    @Inject(DEPOT_FORMATIONS) private readonly depot: DepotFormations,
  ) {}

  lister(domaine?: Domaine): Promise<Formation[]> {
    return this.depot.lister(domaine);
  }

  trouver(id: string): Promise<Formation | undefined> {
    return this.depot.trouver(id);
  }

  async creer(nouvelle: NouvelleFormation): Promise<Formation> {
    const formation: Formation = { id: randomUUID(), ...nouvelle };
    await this.depot.enregistrer(formation);
    return formation;
  }
}
