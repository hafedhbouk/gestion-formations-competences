import * as z from 'zod';

export const schemaDomaine = z.enum([
  'conception',
  'developpement',
  'donnees',
  'reseaux',
]);

export const schemaFormation = z.object({
  id: z.string(),
  titre: z.string(),
  domaine: schemaDomaine,
  dureeHeures: z.number(),
  presentation: z.string(),
});

export type Domaine = z.infer<typeof schemaDomaine>;
export type Formation = z.infer<typeof schemaFormation>;
