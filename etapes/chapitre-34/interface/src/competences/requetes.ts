import {
  schemaCompetenceAcquise,
  schemaSuiviSession,
} from '@centre/contrats/competence';
import { schemaSessionSituee } from '@centre/contrats/session';
import {
  queryOptions,
  useMutation,
  useQueryClient,
} from '@tanstack/react-query';
import * as z from 'zod';
import { demander, verifier } from '../api/demander.ts';

export const requeteMesCompetences = queryOptions({
  queryKey: ['mes-competences'],
  queryFn: async ({ signal }) => {
    const chemin = '/utilisateurs/moi/competences';
    const reponse = await demander(chemin, { signal });
    return verifier(reponse, z.array(schemaCompetenceAcquise));
  },
});

export const requeteMesSessions = queryOptions({
  queryKey: ['mes-sessions'],
  queryFn: async ({ signal }) => {
    const reponse = await demander('/utilisateurs/moi/sessions', { signal });
    return verifier(reponse, z.array(schemaSessionSituee));
  },
});

const adresse = (sessionId: string) =>
  `/sessions/${encodeURIComponent(sessionId)}/competences`;

export const requeteSuivi = (sessionId: string) =>
  queryOptions({
    queryKey: ['suivi', sessionId],
    queryFn: async ({ signal }) => {
      const reponse = await demander(adresse(sessionId), { signal });
      return verifier(reponse, schemaSuiviSession);
    },
  });

type Changement = {
  apprenantId: string;
  competenceId: string;
  acquise: boolean;
};

export function useChangerAcquis(sessionId: string) {
  const client = useQueryClient();

  return useMutation({
    mutationFn: async ({ apprenantId, competenceId, acquise }: Changement) => {
      const cible = [competenceId, 'apprenants', apprenantId]
        .map(encodeURIComponent)
        .join('/');
      const method = acquise ? 'PUT' : 'DELETE';
      const chemin = `${adresse(sessionId)}/${cible}`;
      verifier(await demander(chemin, { method }), z.null());
    },
    onSettled: () => client.invalidateQueries(requeteSuivi(sessionId)),
  });
}
