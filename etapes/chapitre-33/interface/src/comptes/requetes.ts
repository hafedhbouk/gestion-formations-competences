import {
  type Compte,
  type NouveauCompte,
  type NouveauRole,
  schemaCompte,
  schemaPersonne,
} from '@centre/contrats/compte';
import {
  infiniteQueryOptions,
  queryOptions,
  useMutation,
  useQueryClient,
} from '@tanstack/react-query';
import * as z from 'zod';
import { seConnecter } from '../api/acces.ts';
import { demander, envoyerJson, verifier } from '../api/demander.ts';

const PAR_PAGE = 20;

export const requeteComptes = infiniteQueryOptions({
  queryKey: ['comptes'],
  queryFn: async ({ pageParam, signal }) => {
    const page = new URLSearchParams({ limite: String(PAR_PAGE) });
    if (pageParam) page.set('apres', pageParam);
    const reponse = await demander(`/utilisateurs?${page}`, { signal });
    return verifier(reponse, z.array(schemaCompte));
  },
  initialPageParam: '',
  // Une page incomplète est la dernière.
  getNextPageParam: (page: Compte[]) =>
    page.length === PAR_PAGE ? page.at(-1)?.courriel : undefined,
});

export const requeteFormateurs = queryOptions({
  queryKey: ['formateurs'],
  queryFn: async ({ signal }) => {
    const reponse = await demander('/utilisateurs/formateurs', { signal });
    return verifier(reponse, z.array(schemaPersonne));
  },
});

export function useAttribuerRole(id: string) {
  const client = useQueryClient();

  return useMutation({
    mutationFn: async (nouveau: NouveauRole) => {
      const chemin = `/utilisateurs/${encodeURIComponent(id)}`;
      const reponse = await envoyerJson(chemin, nouveau, 'PATCH');
      return verifier(reponse, schemaCompte);
    },
    onSettled: () => client.invalidateQueries(requeteComptes),
  });
}

export async function creerCompte(nouveau: NouveauCompte): Promise<string> {
  verifier(await envoyerJson('/utilisateurs', nouveau), schemaCompte);
  const { courriel, motDePasse } = nouveau;
  await seConnecter({ courriel, motDePasse });
  return 'Votre compte est créé.';
}
