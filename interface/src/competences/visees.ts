import {
  type Competence,
  type Evenement,
  schemaCompetence,
  schemaEvenement,
} from '@centre/contrats/competence';
import {
  queryOptions,
  useMutation,
  useQueryClient,
} from '@tanstack/react-query';
import * as z from 'zod';
import { demander, envoyerJson, verifier } from '../api/demander.ts';
import { ErreurFormat } from '../api/erreurs.ts';
import { suivre } from '../api/suivre.ts';

const adresse = (formationId: string) =>
  `/formations/${encodeURIComponent(formationId)}/competences`;

export const requeteVisees = (formationId: string) =>
  queryOptions({
    queryKey: ['visees', formationId],
    queryFn: async ({ signal }) => {
      const reponse = await demander(adresse(formationId), { signal });
      return verifier(reponse, z.array(schemaCompetence));
    },
  });

export function useEnregistrerVisees(formationId: string) {
  const client = useQueryClient();

  return useMutation({
    mutationFn: async (libelles: string[]): Promise<Competence[]> => {
      const chemin = adresse(formationId);
      const reponse = await envoyerJson(chemin, { libelles }, 'PUT');
      return verifier(reponse, z.array(schemaCompetence));
    },
    onSuccess: (visees) => {
      client.setQueryData(requeteVisees(formationId).queryKey, visees);
    },
  });
}

export async function* suivreProposition(
  formationId: string,
  signal: AbortSignal,
): AsyncGenerator<Evenement> {
  const chemin = `${adresse(formationId)}/proposition`;
  for await (const { nom, donnees } of suivre(chemin, signal)) {
    const evenement = { nom, donnees: JSON.parse(donnees) as unknown };
    const resultat = schemaEvenement.safeParse(evenement);
    if (!resultat.success) throw new ErreurFormat('Événement inattendu');
    yield resultat.data;
    if (nom === 'fin') return;
  }
  throw new ErreurFormat('Le flux s’est arrêté avant la fin');
}
