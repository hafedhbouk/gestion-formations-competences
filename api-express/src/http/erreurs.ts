import type { ErrorRequestHandler, RequestHandler } from 'express';
import * as z from 'zod';
import { FormationInconnue } from '../formations/service.ts';

export const routeInconnue: RequestHandler = (_requete, reponse) => {
  reponse.status(404).json({ message: 'Adresse inconnue' });
};

// Express et ses modules placent un code dans la propriété `status`.
const schemaDemandeInvalide = z.object({
  status: z.number().min(400).max(499),
});

function traduire(erreur: unknown): { code: number; message: string } {
  if (erreur instanceof FormationInconnue) {
    return { code: 404, message: 'Formation inconnue' };
  }
  if (erreur instanceof z.ZodError) {
    return { code: 400, message: 'Paramètre invalide' };
  }
  const demande = schemaDemandeInvalide.safeParse(erreur);
  if (demande.success) {
    return { code: demande.data.status, message: 'Requête invalide' };
  }
  return { code: 500, message: 'Erreur interne' };
}

// Express reconnaît ce traitement à ses quatre paramètres.
export const traiterErreur: ErrorRequestHandler = (
  erreur,
  _requete,
  reponse,
  next,
) => {
  if (reponse.headersSent) return next(erreur);

  const { code, message } = traduire(erreur);
  if (code === 500) console.error(erreur);
  reponse.status(code).json({ message });
};
