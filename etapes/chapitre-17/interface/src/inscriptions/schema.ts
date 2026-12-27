import * as z from 'zod';

const texteCourt = (message: string) =>
  z.string().trim().min(1, message).max(80, '80 caractères au plus.');

export const schemaInscription = z.object({
  sessionId: z.string('Choisissez une session.'),
  prenom: texteCourt('Indiquez votre prénom.'),
  nom: texteCourt('Indiquez votre nom.'),
  courriel: z
    .string()
    .trim()
    .max(120, '120 caractères au plus.')
    .pipe(z.email('Indiquez une adresse comme nom@domaine.example.')),
  objectif: z.string().trim().max(500, '500 caractères au plus.'),
});

export type DemandeInscription = z.infer<typeof schemaInscription>;
