import {
  schemaInscription,
  schemaMonInscription,
} from '@centre/contrats/inscription';
import {
  queryOptions,
  useMutation,
  useQueryClient,
} from '@tanstack/react-query';
import * as z from 'zod';
import { demander, envoyerJson, verifier } from '../api/demander.ts';
import type { Demande } from './schema.ts';

export const requeteMesInscriptions = queryOptions({
  queryKey: ['mes-inscriptions'],
  queryFn: async ({ signal }) => {
    const chemin = '/utilisateurs/moi/inscriptions';
    const reponse = await demander(chemin, { signal });
    return verifier(reponse, z.array(schemaMonInscription));
  },
});

// Les places affichées changent aussi, et même un refus les démentait.
function useRelire() {
  const client = useQueryClient();
  return () =>
    Promise.all([
      client.invalidateQueries({ queryKey: ['formations'] }),
      client.invalidateQueries(requeteMesInscriptions),
    ]);
}

export function useInscrire() {
  return useMutation({
    mutationFn: async ({ sessionId }: Demande): Promise<string> => {
      const chemin = `/sessions/${encodeURIComponent(sessionId)}/inscriptions`;
      const reponse = await demander(chemin, { method: 'POST' });
      verifier(reponse, schemaInscription);
      return 'Votre place est réservée.';
    },
    onSettled: useRelire(),
  });
}

export function useAnnuler() {
  return useMutation({
    mutationFn: async (id: string) => {
      const chemin = `/inscriptions/${encodeURIComponent(id)}`;
      const corps = { statut: 'annulee' };
      const reponse = await envoyerJson(chemin, corps, 'PATCH');
      return verifier(reponse, schemaInscription);
    },
    onSettled: useRelire(),
  });
}
