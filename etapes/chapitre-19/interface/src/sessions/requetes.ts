import {
  queryOptions,
  useMutation,
  useQueryClient,
} from '@tanstack/react-query';
import * as z from 'zod';
import { demander, envoyerJson, verifier } from '../api/demander.ts';
import type { Issue } from '../formulaires/useFormulaire.ts';
import type { NouvelleSession } from './schema.ts';
import { schemaSessionProposee } from './session.ts';

const adresse = (formationId: string) =>
  `/formations/${encodeURIComponent(formationId)}/sessions`;

export const requeteSessions = (formationId: string) =>
  queryOptions({
    queryKey: ['formations', formationId, 'sessions'],
    queryFn: async ({ signal }) =>
      verifier(
        await demander(adresse(formationId), { signal }),
        z.array(schemaSessionProposee),
      ),
  });

export function useOuvrirSession(formationId: string) {
  const client = useQueryClient();

  return useMutation({
    mutationFn: async (session: NouvelleSession): Promise<Issue> => {
      const reponse = await envoyerJson(adresse(formationId), session);
      verifier(reponse, schemaSessionProposee);
      return { ok: true, message: 'La session est ouverte.' };
    },
    onSettled: () => {
      const { queryKey } = requeteSessions(formationId);
      void client.invalidateQueries({ queryKey });
    },
  });
}
