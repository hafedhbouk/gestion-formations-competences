import { FORMATIONS } from './formations/donnees.ts';
import { PageCatalogue } from './pages/PageCatalogue.tsx';

export function App() {
  return <PageCatalogue formations={FORMATIONS} />;
}
