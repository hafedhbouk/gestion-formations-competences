import * as z from 'zod';

export function creerSchemaSession(aujourdHui: () => string) {
  return z
    .object({
      debut: z.iso
        .date('Indiquez la date de début.')
        .refine((jour) => jour > aujourdHui(), 'Choisissez un jour à venir.'),
      fin: z.iso.date('Indiquez la date de fin.'),
      capacite: z.coerce
        .number('Indiquez un nombre.')
        .int('Indiquez un nombre entier.')
        .min(1, 'Prévoyez au moins une place.'),
    })
    .refine(({ debut, fin }) => fin >= debut, {
      path: ['fin'],
      error: 'La fin précède le début.',
    });
}

export type NouvelleSession = z.infer<ReturnType<typeof creerSchemaSession>>;
