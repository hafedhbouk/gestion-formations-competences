import type { Filtres, Formation } from '@centre/contrats/formation';

export interface DepotFormations {
  // Par titre, après « apres », sans dépasser « limite ».
  lister(filtres: Filtres): Promise<Formation[]>;
  trouver(id: string): Promise<Formation | undefined>;
  // Lève le refus « titre-deja-utilise » si le titre existe.
  ajouter(formation: Formation): Promise<void>;
}

// L'interface disparait a l'execution : ce jeton la represente.
export const DEPOT_FORMATIONS = Symbol('DEPOT_FORMATIONS');
