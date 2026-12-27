import { schemaNouvelleSession } from '@centre/contrats/session';
import * as z from 'zod';

// Un formulaire n'envoie que du texte. La règle, elle, est partagée.
export function creerSchemaSession(aujourdHui: () => string) {
  return z
    .object({
      debut: z.string(),
      fin: z.string(),
      capacite: z.transform(Number),
      formateurId: z
        .string()
        .transform((id) => id || undefined)
        .optional(),
    })
    .pipe(
      schemaNouvelleSession.refine(({ debut }) => debut > aujourdHui(), {
        path: ['debut'],
        error: 'Choisissez un jour à venir.',
      }),
    );
}
