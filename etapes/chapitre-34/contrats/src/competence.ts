import { schemaPersonne } from '@centre/contrats/compte';
import { schemaSessionSituee } from '@centre/contrats/session';
import * as z from 'zod';

export const schemaCompetence = z.object({
  id: z.string(),
  libelle: z.string(),
});

// Lettres, chiffres et ponctuation simple : ni adresse, ni balise.
export const schemaLibelle = z
  .string()
  .trim()
  .min(5, 'Cinq caractères au moins.')
  .max(100, '100 caractères au plus.')
  .regex(/^[\p{L}\p{N} '’(),.+#-]+$/u, 'Un caractère n’est pas permis.');

// La liste enregistrée remplace la précédente.
export const schemaVisees = z.strictObject({
  libelles: z
    .array(schemaLibelle)
    .max(12, 'Douze compétences au plus.')
    .refine((l) => new Set(l).size === l.length, 'Une ligne est répétée.'),
});

// Les événements d'une proposition, dans l'ordre où ils arrivent.
export const schemaEvenement = z.discriminatedUnion('nom', [
  z.object({
    nom: z.literal('competence'),
    donnees: z.object({ libelle: schemaLibelle, connue: z.boolean() }),
  }),
  z.object({
    nom: z.literal('fin'),
    donnees: z.object({
      source: z.enum(['modele', 'catalogue']),
      complete: z.boolean(),
    }),
  }),
]);

export const schemaCompetenceAcquise = schemaCompetence.extend({
  valideeLe: z.iso.date(),
  formateur: z.string(),
});

// Tout ce que le formateur doit voir pour valider.
export const schemaSuiviSession = z.object({
  session: schemaSessionSituee,
  terminee: z.boolean(),
  competences: z.array(schemaCompetence),
  apprenants: z.array(schemaPersonne.extend({ acquises: z.array(z.string()) })),
});

export type Competence = z.infer<typeof schemaCompetence>;
export type Visees = z.infer<typeof schemaVisees>;
export type Evenement = z.infer<typeof schemaEvenement>;
export type CompetenceAcquise = z.infer<typeof schemaCompetenceAcquise>;
export type SuiviSession = z.infer<typeof schemaSuiviSession>;
