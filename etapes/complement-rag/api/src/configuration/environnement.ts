import { z } from 'zod';

export const schemaEnvironnement = z.object({
  PORT: z.coerce.number().int().min(1).max(65535).default(3000),
  DATABASE_URL: z.url({ protocol: /^postgres(ql)?$/ }),
  JETON_SECRET: z.string().min(32),
  REQUETES_PAR_MINUTE: z.coerce.number().int().min(1).default(100),
  CONNEXIONS_PAR_MINUTE: z.coerce.number().int().min(1).default(5),
  // Sans adresse, les propositions viennent du catalogue seul.
  MODELE_URL: z.union([z.literal(''), z.url()]).default(''),
  MODELE_CLE: z.string().default(''),
  MODELE_NOM: z.string().default('ai/qwen2.5:7B-Q4_K_M'),
  MODELE_DELAI_MS: z.coerce.number().int().min(1_000).default(60_000),
  PROPOSITIONS_PAR_HEURE: z.coerce.number().int().min(1).default(20),
  // Sans adresse, la recherche dans les documents est fermée.
  VECTEURS_URL: z.union([z.literal(''), z.url()]).default(''),
  VECTEURS_CLE: z.string().default(''),
  VECTEURS_NOM: z.string().default('ai/granite-embedding-multilingual'),
  VECTEURS_DELAI_MS: z.coerce.number().int().min(100).default(10_000),
  // Au-delà, un passage est jugé sans rapport. À mesurer pour chaque modèle.
  VECTEURS_DISTANCE_MAX: z.coerce.number().min(0).max(2).default(0.43),
  QUESTIONS_PAR_HEURE: z.coerce.number().int().min(1).default(30),
  RELAIS: z.coerce.number().int().min(0).default(0),
  VERSION: z.string().default('locale'),
  JOURNAL_SQL: z.stringbool().default(false),
});

export type Environnement = z.infer<typeof schemaEnvironnement>;
