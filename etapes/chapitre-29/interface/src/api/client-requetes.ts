import { QueryClient } from '@tanstack/react-query';
import { lireAcces, suivreAcces } from './acces.ts';
import { meriteUnNouvelEssai } from './erreurs.ts';

export function creerClient(): QueryClient {
  const client = new QueryClient({
    defaultOptions: {
      queries: {
        retry: (echecs, erreur) => echecs < 2 && meriteUnNouvelEssai(erreur),
      },
    },
  });

  // Une personne s'en va : la suivante ne doit rien voir de ses données.
  let precedente: string | undefined;
  suivreAcces(() => {
    const personne = lireAcces()?.compte.id;
    if (precedente && personne !== precedente) void client.resetQueries();
    precedente = personne;
  });
  return client;
}
