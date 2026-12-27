import { z } from 'zod';

export const schemaDemande = z.strictObject({
  apprenantId: z.string().min(1).max(254),
});

export const schemaInscription = z.object({
  id: z.string(),
  sessionId: z.string(),
  apprenantId: z.string(),
  statut: z.enum(['active', 'annulee']),
});

export type Demande = z.infer<typeof schemaDemande>;
export type Inscription = z.infer<typeof schemaInscription>;
