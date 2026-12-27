export interface Depot<T extends { id: string }> {
  lister(): T[];
  trouver(id: string): T | undefined;
  enregistrer(element: T): void;
}
