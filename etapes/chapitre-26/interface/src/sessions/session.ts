import * as z from 'zod';

export const schemaSessionProposee = z.object({
  id: z.string(),
  debut: z.iso.date(),
  fin: z.iso.date(),
  placesRestantes: z.number(),
});

export type SessionProposee = z.infer<typeof schemaSessionProposee>;
