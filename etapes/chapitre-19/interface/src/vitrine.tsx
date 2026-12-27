import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { MemoryRouter, Route, Routes } from 'react-router';
import { Gabarit } from './disposition/Gabarit.tsx';
import { PageComposants } from './pages/PageComposants.tsx';
import { FournisseurSuivies } from './suivies/FournisseurSuivies.tsx';
import './styles/entree.css';

const racine = document.querySelector('#root');
if (racine === null) throw new Error('Élément #root absent');

createRoot(racine).render(
  <StrictMode>
    <FournisseurSuivies>
      <MemoryRouter initialEntries={['/composants']}>
        <Routes>
          <Route element={<Gabarit />}>
            <Route path="composants" element={<PageComposants />} />
          </Route>
        </Routes>
      </MemoryRouter>
    </FournisseurSuivies>
  </StrictMode>,
);
