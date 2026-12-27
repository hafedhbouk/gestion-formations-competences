import { schemaRemplissage } from '@centre/contrats/statistiques';
import { queryOptions } from '@tanstack/react-query';
import * as z from 'zod';
import { demander, verifier } from '../api/demander.ts';

export const requeteRemplissage = queryOptions({
  queryKey: ['remplissage'],
  queryFn: async ({ signal }) => {
    const reponse = await demander('/statistiques/remplissage', { signal });
    return verifier(reponse, z.array(schemaRemplissage));
  },
});
