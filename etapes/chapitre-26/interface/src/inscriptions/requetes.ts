import { useMutation, useQueryClient } from '@tanstack/react-query';
import * as z from 'zod';
import { envoyerJson, verifier } from '../api/demander.ts';
import type { Issue } from '../formulaires/useFormulaire.ts';
import { requeteSessions } from '../sessions/requetes.ts';
import type { DemandeInscription } from './schema.ts';

const REFUS = {
  'session-inconnue': 'Cette session n’existe pas.',
  'session-commencee': 'Les inscriptions sont fermées.',
  'deja-inscrit': 'Vous êtes déjà inscrit à cette session.',
  'session-complete': 'La session est complète.',
};

const schemaRefus = z.object({
  motif: z.enum(Object.keys(REFUS) as (keyof typeof REFUS)[]),
});

async function inscrire(demande: DemandeInscription): Promise<Issue> {
  const id = encodeURIComponent(demande.sessionId);
  const reponse = await envoyerJson(`/sessions/${id}/inscriptions`, {
    // Provisoire : le chapitre 25 prendra l'identité du compte.
    apprenantId: demande.courriel,
  });
  const refus = schemaRefus.safeParse(reponse.corps);
  if (refus.success) {
    return { ok: false, message: REFUS[refus.data.motif] };
  }
  verifier(reponse, z.object({ id: z.string() }));
  return { ok: true, message: 'Votre place est réservée.' };
}

export function useInscrire(formationId: string) {
  const client = useQueryClient();

  return useMutation({
    mutationFn: inscrire,
    // Même après un refus : le nombre de places affiché était dépassé.
    onSettled: () => {
      const { queryKey } = requeteSessions(formationId);
      void client.invalidateQueries({ queryKey });
    },
  });
}
