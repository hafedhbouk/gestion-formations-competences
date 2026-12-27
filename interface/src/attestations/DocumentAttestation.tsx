import type { Attestation } from '@centre/contrats/attestation';
import { formaterJour } from '../sessions/dates.ts';

type Props = { attestation: Attestation };

export function DocumentAttestation({ attestation }: Props) {
  const { code, nom, formation, debut, fin, emiseLe, competences } =
    attestation;

  return (
    <article className="carte">
      <p className="mb-6 font-semibold">Centre de formation</p>
      <p className="mb-6 text-lg">
        <strong>{nom}</strong> a suivi la formation « {formation} », du{' '}
        {formaterJour(debut)} au {formaterJour(fin)}, et y a fait valider les
        compétences suivantes.
      </p>
      <ul className="mb-6 list-disc ps-6">
        {competences.map(({ libelle, valideeLe, formateur }) => (
          <li key={libelle}>
            {libelle}, validée le {formaterJour(valideeLe)} par {formateur}
          </li>
        ))}
      </ul>
      <p className="mb-2">Délivrée le {formaterJour(emiseLe)}.</p>
      <p>
        Code de vérification : <strong className="font-mono">{code}</strong>, à
        saisir sur {window.location.host}/verifier
      </p>
    </article>
  );
}
