import type { Formation } from './formation.ts';

export interface DepotFormations {
  lister(): Promise<Formation[]>;
  trouver(id: string): Promise<Formation | undefined>;
}

export class DepotFormationsMemoire implements DepotFormations {
  readonly #formations: readonly Formation[];

  constructor(formations: readonly Formation[]) {
    this.#formations = formations;
  }

  async lister(): Promise<Formation[]> {
    return [...this.#formations];
  }

  async trouver(id: string): Promise<Formation | undefined> {
    return this.#formations.find((f) => f.id === id);
  }
}
