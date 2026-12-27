import { z } from 'zod';

export const schemaRole = z.enum([
  'apprenant',
  'formateur',
  'responsable',
  'administrateur',
]);

const courriel = z.string().trim().toLowerCase().pipe(z.email().max(254));

export const schemaNouveauCompte = z.strictObject({
  nom: z.string().trim().min(1).max(80),
  courriel,
  motDePasse: z.string().min(15).max(128),
});

export const schemaConnexion = z.strictObject({
  courriel,
  motDePasse: z.string().max(128),
});

export const schemaNouveauRole = z.strictObject({ role: schemaRole });

export const schemaCompte = z.object({
  id: z.string(),
  nom: z.string(),
  courriel: z.string(),
  role: schemaRole,
});

export type Role = z.infer<typeof schemaRole>;
export type NouveauCompte = z.infer<typeof schemaNouveauCompte>;
export type Identifiants = z.infer<typeof schemaConnexion>;
export type NouveauRole = z.infer<typeof schemaNouveauRole>;
export type Compte = z.infer<typeof schemaCompte>;
