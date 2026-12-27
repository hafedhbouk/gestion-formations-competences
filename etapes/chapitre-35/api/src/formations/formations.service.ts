import { randomUUID } from 'node:crypto';
import { Inject, Injectable } from '@nestjs/common';
import { Refus } from '../commun/refus.js';
import { DEPOT_FORMATIONS, type DepotFormations } from './depot-formations.js';
import type {
  Filtres,
  Formation,
  NouvelleFormation,
} from '@centre/contrats/formation';

@Injectable()
export class FormationsService {
  constructor(
    @Inject(DEPOT_FORMATIONS) private readonly depot: DepotFormations,
  ) {}

  lister(filtres: Filtres): Promise<Formation[]> {
    return this.depot.lister(filtres);
  }

  async trouver(id: string): Promise<Formation> {
    const formation = await this.depot.trouver(id);
    if (!formation) {
      throw new Refus('formation-inconnue', "Cette formation n'existe pas.");
    }
    return formation;
  }

  async creer(nouvelle: NouvelleFormation): Promise<Formation> {
    const formation: Formation = { id: randomUUID(), ...nouvelle };
    await this.depot.ajouter(formation);
    return formation;
  }
}
