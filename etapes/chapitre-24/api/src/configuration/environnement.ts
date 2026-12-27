import { z } from 'zod';

export const schemaEnvironnement = z.object({
  PORT: z.coerce.number().int().min(1).max(65535).default(3000),
  DATABASE_URL: z.url({ protocol: /^postgres(ql)?$/ }),
  JOURNAL_SQL: z.stringbool().default(false),
});

export type Environnement = z.infer<typeof schemaEnvironnement>;
