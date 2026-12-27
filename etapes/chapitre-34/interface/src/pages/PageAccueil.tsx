import { Link } from 'react-router';

export function PageAccueil() {
  return (
    <div className="mx-auto max-w-3xl">
      <title>Centre de formation</title>
      <h1 className="titre-page">
        Développer ses compétences, session après session
      </h1>
      <p className="mb-8">
        Choisissez une formation, vérifiez les places restantes et
        inscrivez-vous.
      </p>
      <Link to="/catalogue" className="bouton">
        Voir le catalogue
      </Link>
    </div>
  );
}
