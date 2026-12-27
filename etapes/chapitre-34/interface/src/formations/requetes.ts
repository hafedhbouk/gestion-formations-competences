import {
  type Formation,
  type NouvelleFormation,
  schemaFormation,
} from '@centre/contrats/formation';
import {
  queryOptions,
  useMutation,
  useQueryClient,
} from '@tanstack/react-query';
import * as z from 'zod';
import { demander, envoyerJson, verifier } from '../api/demander.ts';

const UNE_MINUTE = 60_000;
const PAR_PAGE = 100;

// Les filtres travaillent sur tout le catalogue : il est lu en entier.
async function lireCatalogue(signal: AbortSignal): Promise<Formation[]> {
  const toutes: Formation[] = [];
  for (;;) {
    const page = new URLSearchParams({ limite: String(PAR_PAGE) });
    const derniere = toutes.at(-1);
    if (derniere) page.set('apres', derniere.titre);

    const reponse = await demander(`/formations?${page}`, { signal });
    const recues = verifier(reponse, z.array(schemaFormation));
    toutes.push(...recues);
    if (recues.length < PAR_PAGE) return toutes;
  }
}

export const requeteFormations = queryOptions({
  queryKey: ['formations'],
  queryFn: ({ signal }) => lireCatalogue(signal),
  staleTime: UNE_MINUTE,
});

export const requeteFormation = (id: string) =>
  queryOptions({
    queryKey: ['formations', id],
    queryFn: async ({ signal }) => {
      const chemin = `/formations/${encodeURIComponent(id)}`;
      return verifier(await demander(chemin, { signal }), schemaFormation);
    },
    staleTime: UNE_MINUTE,
  });

export function useCreerFormation() {
  const client = useQueryClient();

  return useMutation({
    mutationFn: async (nouvelle: NouvelleFormation): Promise<string> => {
      const reponse = await envoyerJson('/formations', nouvelle);
      const { titre } = verifier(reponse, schemaFormation);
      return `La formation « ${titre} » est au catalogue.`;
    },
    onSettled: () => client.invalidateQueries(requeteFormations),
  });
}
