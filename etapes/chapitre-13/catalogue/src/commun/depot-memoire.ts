import type { Depot } from './depot.ts';

export class DepotMemoire<T extends { id: string }> implements Depot<T> {
  readonly #elements: Map<string, T>;

  constructor(initiaux: readonly T[] = []) {
    this.#elements = new Map(
      initiaux.map((e) => [e.id, structuredClone(e)]),
    );
  }

  async lister(): Promise<T[]> {
    return [...this.#elements.values()].map((e) => structuredClone(e));
  }

  async trouver(id: string): Promise<T | undefined> {
    return structuredClone(this.#elements.get(id));
  }

  async enregistrer(element: T): Promise<void> {
    this.#elements.set(element.id, structuredClone(element));
  }
}
