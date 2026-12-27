import {
  type NouvelleSession,
  schemaSessionProposee,
} from '@centre/contrats/session';
import {
  queryOptions,
  useMutation,
  useQueryClient,
} from '@tanstack/react-query';
import * as z from 'zod';
import { demander, envoyerJson, verifier } from '../api/demander.ts';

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
    mutationFn: async (session: NouvelleSession): Promise<string> => {
      const reponse = await envoyerJson(adresse(formationId), session);
      verifier(reponse, schemaSessionProposee);
      return 'La session est ouverte.';
    },
    onSettled: () =>
      Promise.all([
        client.invalidateQueries(requeteSessions(formationId)),
        client.invalidateQueries({ queryKey: ['remplissage'] }),
      ]),
  });
}
