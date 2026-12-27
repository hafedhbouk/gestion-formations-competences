import { Link } from 'react-router';

export function PageIntrouvable() {
  return (
    <>
      <title>Page introuvable | Centre de formation</title>
      <h1 className="titre-page">Page introuvable</h1>
      <p className="mb-4">Aucune page ne correspond à cette adresse.</p>
      <Link to="/catalogue">Voir le catalogue</Link>
    </>
  );
}
