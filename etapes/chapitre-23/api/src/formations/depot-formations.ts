import type { Domaine, Formation } from './formation.js';

export interface DepotFormations {
  lister(domaine?: Domaine): Promise<Formation[]>;
  trouver(id: string): Promise<Formation | undefined>;
  enregistrer(formation: Formation): Promise<void>;
}

// L'interface disparait a l'execution : ce jeton la represente.
export const DEPOT_FORMATIONS = Symbol('DEPOT_FORMATIONS');
