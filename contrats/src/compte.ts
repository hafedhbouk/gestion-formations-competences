import * as z from 'zod';

export const schemaRole = z.enum([
  'apprenant',
  'formateur',
  'responsable',
  'administrateur',
]);

const courriel = z
  .string()
  .trim()
  .toLowerCase()
  .pipe(z.email('Indiquez une adresse comme nom@domaine.example.').max(254));

export const schemaNouveauCompte = z.strictObject({
  nom: z.string().trim().min(1, 'Indiquez votre nom.').max(80),
  courriel,
  motDePasse: z
    .string()
    .min(15, 'Choisissez au moins 15 caractères.')
    .max(128, '128 caractères au plus.'),
});

export const schemaConnexion = z.strictObject({
  courriel,
  motDePasse: z.string().min(1, 'Indiquez votre mot de passe.').max(128),
});

export const schemaNouveauRole = z.strictObject({ role: schemaRole });

export const schemaCompte = z.object({
  id: z.string(),
  nom: z.string(),
  courriel: z.string(),
  role: schemaRole,
});

// Une personne, telle que les autres la voient.
export const schemaPersonne = schemaCompte.pick({ id: true, nom: true });

export const schemaAcces = z.object({
  jeton: z.string(),
  compte: schemaCompte,
});

export const schemaPageComptes = z.strictObject({
  apres: z.string().optional(),
  limite: z.coerce.number().int().min(1).max(100).default(20),
});

export type Role = z.infer<typeof schemaRole>;
export type NouveauCompte = z.infer<typeof schemaNouveauCompte>;
export type Identifiants = z.infer<typeof schemaConnexion>;
export type NouveauRole = z.infer<typeof schemaNouveauRole>;
export type Compte = z.infer<typeof schemaCompte>;
export type Personne = z.infer<typeof schemaPersonne>;
export type Acces = z.infer<typeof schemaAcces>;
export type PageComptes = z.infer<typeof schemaPageComptes>;
