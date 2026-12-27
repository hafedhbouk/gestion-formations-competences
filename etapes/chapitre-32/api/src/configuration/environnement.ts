import { z } from 'zod';

export const schemaEnvironnement = z.object({
  PORT: z.coerce.number().int().min(1).max(65535).default(3000),
  DATABASE_URL: z.url({ protocol: /^postgres(ql)?$/ }),
  JETON_SECRET: z.string().min(32),
  REQUETES_PAR_MINUTE: z.coerce.number().int().min(1).default(100),
  CONNEXIONS_PAR_MINUTE: z.coerce.number().int().min(1).default(5),
  RELAIS: z.coerce.number().int().min(0).default(0),
  VERSION: z.string().default('locale'),
  JOURNAL_SQL: z.stringbool().default(false),
});

export type Environnement = z.infer<typeof schemaEnvironnement>;
