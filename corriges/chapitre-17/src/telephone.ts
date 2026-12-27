import * as z from 'zod';

const numero = z
  .string()
  .regex(/^\+?\d{8,15}$/, 'Indiquez de 8 à 15 chiffres.');

// Un champ vide devient `undefined` : absent, et non faux.
export const telephoneFacultatif = z
  .string()
  .transform((texte) => texte.replaceAll(/[\s.-]/g, '') || undefined)
  .pipe(numero.optional());

export type SaisieTelephone = z.input<typeof telephoneFacultatif>;
export type Telephone = z.output<typeof telephoneFacultatif>;
