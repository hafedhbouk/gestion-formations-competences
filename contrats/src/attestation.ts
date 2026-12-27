import * as z from 'zod';

// Sans I, L, O ni U : on ne confond pas deux caractères en recopiant.
export const ALPHABET = '0123456789ABCDEFGHJKMNPQRSTVWXYZ';

// « k7qf 2m9x… » devient « K7QF-2M9X-… » ; rien, si ce n'est pas un code.
export function normaliserCode(saisie: string): string | undefined {
  const signes = saisie.toUpperCase().replace(/[\s-]/g, '');
  const forme = new RegExp(`^[${ALPHABET}]{16}$`);
  if (!forme.test(signes)) return undefined;
  return signes.match(/.{4}/g)?.join('-');
}

// Ce que voit toute personne qui possède le code, et rien de plus.
export const schemaAttestation = z.object({
  code: z.string(),
  nom: z.string(),
  formation: z.string(),
  debut: z.iso.date(),
  fin: z.iso.date(),
  emiseLe: z.iso.date(),
  valable: z.boolean(),
  competences: z.array(
    z.object({
      libelle: z.string(),
      valideeLe: z.iso.date(),
      formateur: z.string(),
    }),
  ),
});

export type Attestation = z.infer<typeof schemaAttestation>;
