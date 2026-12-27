import * as z from 'zod';

export const schemaNouvelleSession = z
  .strictObject({
    debut: z.iso.date('Indiquez la date de début.'),
    fin: z.iso.date('Indiquez la date de fin.'),
    capacite: z
      .number('Indiquez un nombre.')
      .int('Indiquez un nombre entier.')
      .min(1, 'Prévoyez au moins une place.')
      .max(500, '500 places au plus.'),
    formateurId: z.string().optional(),
  })
  .refine(({ debut, fin }) => fin >= debut, {
    path: ['fin'],
    error: 'La fin précède le début.',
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

// Une session vue hors de sa formation, donc avec son titre.
export const schemaSessionSituee = z.object({
  id: z.string(),
  debut: z.iso.date(),
  fin: z.iso.date(),
  formation: z.object({ id: z.string(), titre: z.string() }),
});

export type NouvelleSession = z.infer<typeof schemaNouvelleSession>;
export type SessionProposee = z.infer<typeof schemaSessionProposee>;
export type SessionSituee = z.infer<typeof schemaSessionSituee>;
