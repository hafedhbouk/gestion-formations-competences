// Exercice 3 : la documentation n'est publiée que sur demande.
import type { INestApplication } from '@nestjs/common';
import { z } from 'zod';
import { schemaEnvironnement } from '../../src/configuration/environnement.js';
import { publierDocumentation } from '../../src/documentation.js';

export const schemaAvecDocumentation = schemaEnvironnement.extend({
  DOCUMENTATION: z.stringbool().default(false),
});

export function publierSiDemande(
  app: INestApplication,
  { DOCUMENTATION }: z.infer<typeof schemaAvecDocumentation>,
): void {
  if (DOCUMENTATION) publierDocumentation(app);
}
