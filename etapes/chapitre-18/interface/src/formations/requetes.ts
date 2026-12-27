import { queryOptions } from '@tanstack/react-query';
import * as z from 'zod';
import { demander, verifier } from '../api/demander.ts';
import { schemaFormation } from './formation.ts';

const UNE_MINUTE = 60_000;

export const requeteFormations = queryOptions({
  queryKey: ['formations'],
  queryFn: async ({ signal }) =>
    verifier(
      await demander('/formations', { signal }),
      z.array(schemaFormation),
    ),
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
