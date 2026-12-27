import { FORMATIONS } from './formations/donnees.ts';
import { FournisseurSuivies } from './suivies/FournisseurSuivies.tsx';
import { PageCatalogue } from './pages/PageCatalogue.tsx';

export function App() {
  return (
    <FournisseurSuivies>
      <PageCatalogue formations={FORMATIONS} />
    </FournisseurSuivies>
  );
}
