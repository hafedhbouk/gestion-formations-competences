import * as z from 'zod';

// L'identité vient du compte : il ne reste qu'un choix à faire.
export const schemaDemande = z.object({
  sessionId: z.string('Choisissez une session.'),
});

export type Demande = z.infer<typeof schemaDemande>;
