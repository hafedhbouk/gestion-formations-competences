import { z } from 'zod';

const schemaStatut = z.enum(['active', 'annulee']);

export const schemaAnnulation = z.strictObject({
  statut: z.literal('annulee'),
});

export const schemaInscription = z.object({
  id: z.string(),
  sessionId: z.string(),
  apprenantId: z.string(),
  statut: schemaStatut,
});

export const schemaInscrit = z.object({
  id: z.string(),
  inscriteLe: z.iso.datetime(),
  apprenant: z.object({ id: z.string(), nom: z.string() }).nullable(),
});

export type Inscription = z.infer<typeof schemaInscription>;
export type Inscrit = z.infer<typeof schemaInscrit>;
