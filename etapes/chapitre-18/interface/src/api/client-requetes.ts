import { QueryClient } from '@tanstack/react-query';
import { meriteUnNouvelEssai } from './erreurs.ts';

export const creerClient = () =>
  new QueryClient({
    defaultOptions: {
      queries: {
        retry: (echecs, erreur) => echecs < 2 && meriteUnNouvelEssai(erreur),
      },
    },
  });
