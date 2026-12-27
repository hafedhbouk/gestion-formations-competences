import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router';
import { AfficherRequete } from '../api/AfficherRequete.tsx';
import { requeteMesCompetences } from '../competences/requetes.ts';
import { CarteInscription } from '../inscriptions/CarteInscription.tsx';
import { requeteMesInscriptions } from '../inscriptions/requetes.ts';
import { aujourdHui, formaterJour } from '../sessions/dates.ts';

export function PageMesInscriptions() {
  const inscriptions = useQuery(requeteMesInscriptions);
  const competences = useQuery(requeteMesCompetences);

  return (
    <div className="mx-auto max-w-3xl">
      <title>Mes inscriptions | Centre de formation</title>
      <h1 className="titre-page">Mes inscriptions</h1>
      <h2 className="titre-section">Sessions</h2>
      <AfficherRequete requete={inscriptions}>
        {(liste) =>
          liste.length > 0 ? (
            <ul role="list" className="grid gap-4">
              {liste.map((inscription) => (
                <CarteInscription
                  key={inscription.id}
                  inscription={inscription}
                  jour={aujourdHui()}
                />
              ))}
            </ul>
          ) : (
            <p>
              Aucune inscription. <Link to="/catalogue">Voir le catalogue</Link>
            </p>
          )
        }
      </AfficherRequete>
      <h2 className="titre-section">Compétences validées</h2>
      <AfficherRequete requete={competences}>
        {(liste) =>
          liste.length > 0 ? (
            <ul className="list-disc ps-6">
              {liste.map(({ id, libelle, valideeLe, formateur }) => (
                <li key={id}>
                  {libelle}, validée le {formaterJour(valideeLe)} par{' '}
                  {formateur}
                </li>
              ))}
            </ul>
          ) : (
            <p>
              Aucune compétence n'est encore validée. Votre formateur les valide
              après la session.
            </p>
          )
        }
      </AfficherRequete>
    </div>
  );
}
