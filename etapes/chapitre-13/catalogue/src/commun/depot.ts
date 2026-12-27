export interface Depot<T extends { id: string }> {
  lister(): Promise<T[]>;
  trouver(id: string): Promise<T | undefined>;
  enregistrer(element: T): Promise<void>;
}
