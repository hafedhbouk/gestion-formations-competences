import { useQuery } from '@tanstack/react-query';
import { useParams } from 'react-router';
import { AfficherRequete } from '../api/AfficherRequete.tsx';
import { DocumentAttestation } from '../attestations/DocumentAttestation.tsx';
import { requeteAttestation } from '../attestations/requetes.ts';
import { Bouton } from '../composants/Bouton.tsx';

export function PageAttestation() {
  const { code = '' } = useParams();
  const requete = useQuery(requeteAttestation(code));

  return (
    <div className="mx-auto max-w-3xl">
      <title>Attestation | Centre de formation</title>
      <meta name="robots" content="noindex" />
      <h1 className="titre-page">Attestation de compétences</h1>
      <AfficherRequete requete={requete}>
        {(attestation) => (
          <>
            {attestation.valable ? (
              <p className="mb-6 font-semibold text-succes print:hidden">
                Cette attestation est valable.
              </p>
            ) : (
              <p className="erreur mb-6">
                Cette attestation n'est plus valable : une validation a été
                retirée.
              </p>
            )}
            <DocumentAttestation attestation={attestation} />
            <p className="mt-6 print:hidden">
              <Bouton onClick={() => window.print()}>
                Imprimer ou enregistrer en PDF
              </Bouton>
            </p>
          </>
        )}
      </AfficherRequete>
    </div>
  );
}
