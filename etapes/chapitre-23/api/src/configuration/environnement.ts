import { z } from 'zod';

export const schemaEnvironnement = z.object({
  PORT: z.coerce.number().int().min(1).max(65535).default(3000),
  DONNEES_DEMONSTRATION: z.stringbool().default(false),
});

export type Environnement = z.infer<typeof schemaEnvironnement>;
