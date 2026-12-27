import * as z from 'zod';

// Une règle du métier s'oppose à la demande.
export const schemaMotif = z.enum([
  'formation-inconnue',
  'titre-deja-utilise',
  'session-inconnue',
  'session-commencee',
  'session-complete',
  'session-non-terminee',
  'deja-inscrit',
  'deja-en-attente',
  'places-disponibles',
  'inscription-inconnue',
  'inscription-annulee',
  'annulation-impossible',
  'competence-non-visee',
  'formateur-inconnu',
  'identifiants-incorrects',
  'non-connecte',
  'role-insuffisant',
  'acces-refuse',
  'courriel-deja-utilise',
  'compte-inconnu',
  'aucune-competence-validee',
  'attestation-inconnue',
  'document-inconnu',
  'recherche-indisponible',
]);

export const schemaDetail = z.object({
  champ: z.string(),
  message: z.string(),
});

// Le corps de toute réponse 4xx ou 5xx.
export const schemaErreur = z.object({
  motif: z.union([
    schemaMotif,
    z.enum(['donnees-invalides', 'erreur-interne']),
    z.templateLiteral(['http-', z.int()]),
  ]),
  message: z.string(),
  details: z.array(schemaDetail).optional(),
});

export type Motif = z.infer<typeof schemaMotif>;
export type Detail = z.infer<typeof schemaDetail>;
export type Erreur = z.infer<typeof schemaErreur>;
