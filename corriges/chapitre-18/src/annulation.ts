import { useMutation, useQueryClient } from '@tanstack/react-query';

export type MonInscription = {
  id: string;
  titre: string;
  statut: 'active' | 'annulee';
};

export const CLE = ['mes-inscriptions'];

export function useAnnuler(annuler: (id: string) => Promise<void>) {
  const client = useQueryClient();

  return useMutation({
    mutationFn: annuler,
    onMutate: async (id) => {
      // Une lecture en cours écraserait la modification immédiate.
      await client.cancelQueries({ queryKey: CLE });
      const avant = client.getQueryData<MonInscription[]>(CLE);
      client.setQueryData<MonInscription[]>(CLE, (liste) =>
        liste?.map((i) => (i.id === id ? { ...i, statut: 'annulee' } : i)),
      );
      return { avant };
    },
    onError: (_erreur, _id, contexte) => {
      client.setQueryData(CLE, contexte?.avant);
    },
    onSettled: () => {
      void client.invalidateQueries({ queryKey: CLE });
    },
  });
}
