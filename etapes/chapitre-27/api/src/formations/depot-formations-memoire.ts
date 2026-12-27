import type { DepotFormations } from './depot-formations.js';
import type { Filtres, Formation } from '@centre/contrats/formation';
import { titreDejaUtilise } from './formation.js';

export class DepotFormationsMemoire implements DepotFormations {
  readonly #formations: Map<string, Formation>;

  constructor(initiales: Formation[] = []) {
    this.#formations = new Map(initiales.map((f) => [f.id, { ...f }]));
  }

  async lister({ domaine, apres, limite }: Filtres): Promise<Formation[]> {
    return [...this.#formations.values()]
      .filter((f) => domaine === undefined || f.domaine === domaine)
      .toSorted((a, b) => a.titre.localeCompare(b.titre, 'fr'))
      .filter((f) => !apres || f.titre.localeCompare(apres, 'fr') > 0)
      .slice(0, limite)
      .map((f) => ({ ...f }));
  }

  async trouver(id: string): Promise<Formation | undefined> {
    const formation = this.#formations.get(id);
    return formation && { ...formation };
  }

  async ajouter(formation: Formation): Promise<void> {
    for (const { titre } of this.#formations.values()) {
      if (titre === formation.titre) throw titreDejaUtilise();
    }
    this.#formations.set(formation.id, { ...formation });
  }
}
