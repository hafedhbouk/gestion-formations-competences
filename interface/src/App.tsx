import { Route, Routes } from 'react-router';
import { RouteReservee } from './connexion/RouteReservee.tsx';
import { Gabarit } from './disposition/Gabarit.tsx';
import { PageAccueil } from './pages/PageAccueil.tsx';
import { PageAttestation } from './pages/PageAttestation.tsx';
import { PageCatalogue } from './pages/PageCatalogue.tsx';
import { PageCompetencesVisees } from './pages/PageCompetencesVisees.tsx';
import { PageComptes } from './pages/PageComptes.tsx';
import { PageConnexion } from './pages/PageConnexion.tsx';
import { PageFormation } from './pages/PageFormation.tsx';
import { PageInscription } from './pages/PageInscription.tsx';
import { PageIntrouvable } from './pages/PageIntrouvable.tsx';
import { PageMesInscriptions } from './pages/PageMesInscriptions.tsx';
import { PageMesSessions } from './pages/PageMesSessions.tsx';
import { PageNouveauCompte } from './pages/PageNouveauCompte.tsx';
import { PageNouvelleFormation } from './pages/PageNouvelleFormation.tsx';
import { PageNouvelleSession } from './pages/PageNouvelleSession.tsx';
import { PageSuiviSession } from './pages/PageSuiviSession.tsx';
import { PageTableauDeBord } from './pages/PageTableauDeBord.tsx';
import { PageVerification } from './pages/PageVerification.tsx';

export function App() {
  return (
    <Routes>
      <Route element={<Gabarit />}>
        <Route index element={<PageAccueil />} />
        <Route path="catalogue" element={<PageCatalogue />} />
        <Route path="formations/:formationId" element={<PageFormation />} />
        <Route path="verifier" element={<PageVerification />} />
        <Route path="attestations/:code" element={<PageAttestation />} />
        <Route path="connexion" element={<PageConnexion />} />
        <Route path="nouveau-compte" element={<PageNouveauCompte />} />

        <Route element={<RouteReservee roles={['apprenant']} />}>
          <Route path="mes-inscriptions" element={<PageMesInscriptions />} />
          <Route
            path="formations/:formationId/inscription"
            element={<PageInscription />}
          />
        </Route>

        <Route element={<RouteReservee roles={['formateur']} />}>
          <Route path="mes-sessions" element={<PageMesSessions />} />
          <Route
            path="mes-sessions/:sessionId"
            element={<PageSuiviSession />}
          />
        </Route>

        <Route element={<RouteReservee roles={['responsable']} />}>
          <Route path="sessions" element={<PageTableauDeBord />} />
          <Route
            path="formations/nouvelle"
            element={<PageNouvelleFormation />}
          />
          <Route
            path="formations/:formationId/competences"
            element={<PageCompetencesVisees />}
          />
          <Route
            path="formations/:formationId/sessions/nouvelle"
            element={<PageNouvelleSession />}
          />
        </Route>

        <Route element={<RouteReservee roles={['administrateur']} />}>
          <Route path="comptes" element={<PageComptes />} />
        </Route>

        <Route path="*" element={<PageIntrouvable />} />
      </Route>
    </Routes>
  );
}
