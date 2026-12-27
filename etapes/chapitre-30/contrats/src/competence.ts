import { schemaPersonne } from '@centre/contrats/compte';
import { schemaSessionSituee } from '@centre/contrats/session';
import * as z from 'zod';

const schemaCompetence = z.object({ id: z.string(), libelle: z.string() });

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

export type CompetenceAcquise = z.infer<typeof schemaCompetenceAcquise>;
export type SuiviSession = z.infer<typeof schemaSuiviSession>;
