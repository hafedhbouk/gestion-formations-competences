import { randomUUID } from 'node:crypto';
import { Inject, Injectable } from '@nestjs/common';
import { Refus } from '../commun/refus.js';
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

  async trouver(id: string): Promise<Formation> {
    const formation = await this.depot.trouver(id);
    if (!formation) {
      throw new Refus('formation-inconnue', "Cette formation n'existe pas.");
    }
    return formation;
  }

  async creer(nouvelle: NouvelleFormation): Promise<Formation> {
    const existantes = await this.depot.lister();
    if (existantes.some((f) => f.titre === nouvelle.titre)) {
      throw new Refus('titre-deja-utilise', 'Une formation porte ce titre.');
    }
    const formation: Formation = { id: randomUUID(), ...nouvelle };
    await this.depot.enregistrer(formation);
    return formation;
  }
}
