import { schemaAttestation } from '@centre/contrats/attestation';
import {
  queryOptions,
  useMutation,
  useQueryClient,
} from '@tanstack/react-query';
import { demander, verifier } from '../api/demander.ts';

export const requeteAttestation = (code: string) =>
  queryOptions({
    queryKey: ['attestation', code],
    queryFn: async ({ signal }) => {
      const chemin = `/attestations/${encodeURIComponent(code)}`;
      const reponse = await demander(chemin, { signal });
      return verifier(reponse, schemaAttestation);
    },
  });

export function useObtenir() {
  const client = useQueryClient();

  return useMutation({
    mutationFn: async (sessionId: string) => {
      const chemin = `/sessions/${encodeURIComponent(sessionId)}/attestations`;
      const reponse = await demander(chemin, { method: 'POST' });
      return verifier(reponse, schemaAttestation);
    },
    onSuccess: (attestation) => {
      const { queryKey } = requeteAttestation(attestation.code);
      client.setQueryData(queryKey, attestation);
    },
  });
}
