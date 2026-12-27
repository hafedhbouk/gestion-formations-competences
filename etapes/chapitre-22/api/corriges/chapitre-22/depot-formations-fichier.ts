import { readFile } from 'node:fs/promises';
import { DepotFormationsMemoire } from '../../src/formations/depot-formations-memoire.js';
import type { DepotFormations } from '../../src/formations/depot-formations.js';
import type { Formation } from '../../src/formations/formation.js';

// Le fichier fournit l'etat initial ; les ajouts restent en memoire.
export async function creerDepot(
  fichier: string | undefined,
): Promise<DepotFormations> {
  if (fichier === undefined) return new DepotFormationsMemoire();

  const contenu = await readFile(fichier, 'utf8');
  return new DepotFormationsMemoire(JSON.parse(contenu) as Formation[]);
}
