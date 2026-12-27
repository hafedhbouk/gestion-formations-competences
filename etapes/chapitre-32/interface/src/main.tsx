// Avant tout import qui définit un schéma.
import './reglage-zod.ts';
import { QueryClientProvider } from '@tanstack/react-query';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router';
import { changerAcces, lireAcces, renouveler } from './api/acces.ts';
import { creerClient } from './api/client-requetes.ts';
import { App } from './App.tsx';
import { FournisseurSuivies } from './suivies/FournisseurSuivies.tsx';
import './styles/entree.css';

const racine = document.querySelector('#root');
if (racine === null) throw new Error('Élément #root absent');

// Le cookie dit au serveur qui revient. L'affichage n'attend pas la réponse.
renouveler().catch(() => {
  if (lireAcces() === undefined) changerAcces(null);
});

createRoot(racine).render(
  <StrictMode>
    <QueryClientProvider client={creerClient()}>
      <BrowserRouter useTransitions={false}>
        <FournisseurSuivies>
          <App />
        </FournisseurSuivies>
      </BrowserRouter>
    </QueryClientProvider>
  </StrictMode>,
);
