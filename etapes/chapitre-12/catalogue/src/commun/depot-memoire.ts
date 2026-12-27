import type { Depot } from './depot.ts';

export class DepotMemoire<T extends { id: string }> implements Depot<T> {
  readonly #elements = new Map<string, T>();

  constructor(initiaux: readonly T[] = []) {
    for (const element of initiaux) this.enregistrer(element);
  }

  lister(): T[] {
    return [...this.#elements.values()].map((e) => structuredClone(e));
  }

  trouver(id: string): T | undefined {
    return structuredClone(this.#elements.get(id));
  }

  enregistrer(element: T): void {
    this.#elements.set(element.id, structuredClone(element));
  }
}
