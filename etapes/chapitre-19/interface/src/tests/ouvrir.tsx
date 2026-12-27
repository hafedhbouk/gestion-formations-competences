import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { render } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router';
import { App } from '../App.tsx';
import { FournisseurSuivies } from '../suivies/FournisseurSuivies.tsx';

// Chaque test reçoit une application neuve et un cache vide.
export function ouvrir(adresse: string) {
  const personne = userEvent.setup();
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
