// Exercice 1 : GET /api/formations?dureeMax=14
import { z } from 'zod';
import { schemaDomaine } from '../../src/formations/formation.js';

// Une chaîne vide deviendrait 0 avec z.coerce : min(1) la refuse.
export const schemaFiltresDuree = z.strictObject({
  domaine: schemaDomaine.optional(),
  dureeMax: z.coerce.number().int().min(1).optional(),
});

export type FiltresDuree = z.infer<typeof schemaFiltresDuree>;

export function filtrer<F extends { dureeHeures: number }>(
  formations: F[],
  { dureeMax = Infinity }: FiltresDuree,
): F[] {
  return formations.filter((f) => f.dureeHeures <= dureeMax);
}
