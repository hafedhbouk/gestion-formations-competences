import { z } from 'zod';

export const schemaNouvelleSession = z
  .strictObject({
    debut: z.iso.date(),
    fin: z.iso.date(),
    capacite: z.number().int().min(1).max(500),
  })
  .refine(({ debut, fin }) => fin >= debut, {
    path: ['fin'],
    error: 'La fin ne peut pas précéder le début.',
  })
  .meta({ description: 'La fin ne précède pas le début.' });

export const schemaSessionProposee = z.object({
  id: z.string(),
  formationId: z.string(),
  debut: z.iso.date(),
  fin: z.iso.date(),
  capacite: z.number(),
  placesRestantes: z.number(),
});

export type NouvelleSession = z.infer<typeof schemaNouvelleSession>;
export type SessionProposee = z.infer<typeof schemaSessionProposee>;

// Ce que l'application conserve ; formateurId ne sort pas de l'API.
export interface Session extends NouvelleSession {
  id: string;
  formationId: string;
  formateurId?: string | null;
}

export interface SessionComptee extends Session {
  inscrits: number;
}
