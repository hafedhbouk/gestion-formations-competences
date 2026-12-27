import * as z from 'zod';

export const schemaRemplissage = z.object({
  id: z.string(),
  titre: z.string(),
  debut: z.iso.date(),
  capacite: z.number(),
  inscrits: z.number(),
  rang: z.number(),
});

export type Remplissage = z.infer<typeof schemaRemplissage>;
