import type { DepotFormations } from './depot-formations.js';
import type { Domaine, Formation } from './formation.js';

export class DepotFormationsMemoire implements DepotFormations {
  readonly #formations: Map<string, Formation>;

  constructor(initiales: Formation[] = []) {
    this.#formations = new Map(initiales.map((f) => [f.id, { ...f }]));
  }

  async lister(domaine?: Domaine): Promise<Formation[]> {
    return [...this.#formations.values()]
      .filter((f) => domaine === undefined || f.domaine === domaine)
      .map((f) => ({ ...f }));
  }

  async trouver(id: string): Promise<Formation | undefined> {
    const formation = this.#formations.get(id);
    return formation && { ...formation };
  }

  async enregistrer(formation: Formation): Promise<void> {
    this.#formations.set(formation.id, { ...formation });
  }
}
