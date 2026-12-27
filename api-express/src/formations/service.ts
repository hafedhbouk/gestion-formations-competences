import type { DepotFormations } from './depot.ts';
import type { Domaine, Formation } from './formation.ts';

export class FormationInconnue extends Error {}

export class ServiceFormations {
  readonly #depot: DepotFormations;

  constructor(depot: DepotFormations) {
    this.#depot = depot;
  }

  async lister(domaine?: Domaine): Promise<Formation[]> {
    const formations = await this.#depot.lister();
    return formations
      .filter((f) => domaine === undefined || f.domaine === domaine)
      .toSorted((a, b) => a.titre.localeCompare(b.titre, 'fr'));
  }

  async trouver(id: string): Promise<Formation> {
    const formation = await this.#depot.trouver(id);
    if (!formation) throw new FormationInconnue(`Formation ${id} inconnue`);
    return formation;
  }
}
