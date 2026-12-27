import { useLocation } from 'react-router';
import * as z from 'zod';

const schemaEtat = z.object({ retour: z.string() });

// La page demandée avant la connexion, gardée hors de l'adresse.
export function useRetour(): string | undefined {
  const { state } = useLocation();
  return schemaEtat.safeParse(state).data?.retour;
}
