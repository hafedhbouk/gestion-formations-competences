import { Route, Routes } from 'react-router';
import { Gabarit } from './disposition/Gabarit.tsx';
import { PageAccueil } from './pages/PageAccueil.tsx';
import { PageCatalogue } from './pages/PageCatalogue.tsx';
import { PageFormation } from './pages/PageFormation.tsx';
import { PageInscription } from './pages/PageInscription.tsx';
import { PageIntrouvable } from './pages/PageIntrouvable.tsx';
import { PageNouvelleSession } from './pages/PageNouvelleSession.tsx';

export function App() {
  return (
    <Routes>
      <Route element={<Gabarit />}>
        <Route index element={<PageAccueil />} />
        <Route path="catalogue" element={<PageCatalogue />} />
        <Route path="formations/:formationId">
          <Route index element={<PageFormation />} />
          <Route path="inscription" element={<PageInscription />} />
          <Route path="sessions/nouvelle" element={<PageNouvelleSession />} />
        </Route>
        <Route path="*" element={<PageIntrouvable />} />
      </Route>
    </Routes>
  );
}
