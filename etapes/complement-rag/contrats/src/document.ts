import * as z from 'zod';

export const schemaQuestion = z.strictObject({
  question: z
    .string()
    .trim()
    .min(5, 'Cinq caractères au moins.')
    .max(300, '300 caractères au plus.'),
});

// Écrite par le programme, jamais par le modèle.
export const schemaSource = z.object({
  titre: z.string(),
  rubrique: z.string(),
  lien: z.string(),
});

export const schemaReponseDocuments = z.object({
  // « extraits » : des passages proches, sans réponse rédigée.
  statut: z.enum(['repondu', 'introuvable', 'extraits']),
  reponse: z.string(),
  sources: z.array(schemaSource),
});

export const schemaDocument = z.object({
  id: z.string(),
  titre: z.string(),
  rubriques: z.array(
    z.object({ ancre: z.string(), titre: z.string(), texte: z.string() }),
  ),
});

export type Question = z.infer<typeof schemaQuestion>;
export type Source = z.infer<typeof schemaSource>;
export type ReponseDocuments = z.infer<typeof schemaReponseDocuments>;
export type Document = z.infer<typeof schemaDocument>;
