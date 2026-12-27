import { schemaPersonne } from '@centre/contrats/compte';
import { schemaSessionSituee } from '@centre/contrats/session';
import * as z from 'zod';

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
  apprenant: schemaPersonne.nullable(),
});

export const schemaMonInscription = z.object({
  id: z.string(),
  statut: schemaStatut,
  session: schemaSessionSituee,
});

export type Inscription = z.infer<typeof schemaInscription>;
export type Inscrit = z.infer<typeof schemaInscrit>;
export type MonInscription = z.infer<typeof schemaMonInscription>;
