import { FORMATIONS } from './formations/donnees.ts';
import { PageCatalogue } from './pages/PageCatalogue.tsx';
import { PageInscription } from './pages/PageInscription.tsx';
import { PageNouvelleSession } from './pages/PageNouvelleSession.tsx';
import { FournisseurSuivies } from './suivies/FournisseurSuivies.tsx';

// Choix provisoire : le chapitre 18 installe une vraie navigation.
function choisirPage(adresse: string) {
  switch (adresse) {
    case '/inscription':
      return <PageInscription />;
    case '/sessions/nouvelle':
      return <PageNouvelleSession />;
    default:
      return <PageCatalogue formations={FORMATIONS} />;
  }
}

export function App() {
  return (
    <FournisseurSuivies>{choisirPage(location.pathname)}</FournisseurSuivies>
  );
}
