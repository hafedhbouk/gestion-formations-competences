import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { render } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router';
import type { Compte } from '@centre/contrats/compte';
import { changerAcces } from '../api/acces.ts';
import { App } from '../App.tsx';
import { FournisseurSuivies } from '../suivies/FournisseurSuivies.tsx';

// Chaque test reçoit une application neuve et un cache vide.
export function ouvrir(adresse: string, compte?: Compte) {
  const personne = userEvent.setup();
  changerAcces(compte ? { jeton: 'jeton', compte } : null);
  const client = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });

  render(
    <QueryClientProvider client={client}>
      <MemoryRouter initialEntries={[adresse]} useTransitions={false}>
        <FournisseurSuivies>
          <App />
        </FournisseurSuivies>
      </MemoryRouter>
    </QueryClientProvider>,
  );
  return personne;
}
