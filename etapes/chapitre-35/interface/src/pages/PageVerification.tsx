import { normaliserCode } from '@centre/contrats/attestation';
import { type SubmitEvent, useState } from 'react';
import { useNavigate } from 'react-router';
import { Bouton } from '../composants/Bouton.tsx';
import { Champ } from '../composants/Champ.tsx';

export function PageVerification() {
  const naviguer = useNavigate();
  const [erreurs, setErreurs] = useState<string[]>();

  function chercher(evenement: SubmitEvent<HTMLFormElement>) {
    evenement.preventDefault();
    const saisie = new FormData(evenement.currentTarget).get('code');
    const code = typeof saisie === 'string' && normaliserCode(saisie);
    if (code) void naviguer(`/attestations/${code}`);
    else setErreurs(['Un code compte 16 lettres et chiffres.']);
  }

  return (
    <div className="mx-auto max-w-xl">
      <title>Vérifier une attestation | Centre de formation</title>
      <h1 className="titre-page">Vérifier une attestation</h1>
      <p className="mb-6">Le code figure au bas du document.</p>
      <form noValidate onSubmit={chercher}>
        <Champ
          libelle="Code de vérification"
          name="code"
          autoComplete="off"
          erreurs={erreurs}
        />
        <Bouton type="submit">Vérifier</Bouton>
      </form>
    </div>
  );
}
