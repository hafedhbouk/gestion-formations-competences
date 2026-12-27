import { useState } from 'react';
import { Champ } from '../composants/Champ.tsx';
import { Confirmation } from '../formulaires/Confirmation.tsx';
import { EtatEnvoi } from '../formulaires/EtatEnvoi.tsx';
import { type Reponse, useFormulaire } from '../formulaires/useFormulaire.ts';
import { compterJours } from './dates.ts';
import { creerSchemaSession, type NouvelleSession } from './schema.ts';

type Props = {
  aujourdHui: () => string;
  envoyer: (session: NouvelleSession) => Promise<Reponse>;
};

export function FormulaireSession({ aujourdHui, envoyer }: Props) {
  const [debut, setDebut] = useState('');
  const [fin, setFin] = useState('');
  const { erreurs, envoi, soumettre } = useFormulaire(
    creerSchemaSession(aujourdHui),
    envoyer,
  );
  const jours = compterJours(debut, fin);

  if (envoi.etape === 'succes') {
    return <Confirmation>{envoi.message}</Confirmation>;
  }

  return (
    <form noValidate onSubmit={(e) => void soumettre(e)}>
      <div className="flex flex-wrap gap-x-4">
        <Champ
          libelle="Premier jour"
          name="debut"
          type="date"
          required
          value={debut}
          onChange={(e) => setDebut(e.target.value)}
          erreurs={erreurs.debut}
        />
        <Champ
          libelle="Dernier jour"
          name="fin"
          type="date"
          required
          value={fin}
          onChange={(e) => setFin(e.target.value)}
          erreurs={erreurs.fin}
        />
      </div>
      <p role="status" className="mb-4">
        {jours && `Durée en jours : ${jours}`}
      </p>
      <Champ
        libelle="Nombre de places"
        name="capacite"
        inputMode="numeric"
        required
        erreurs={erreurs.capacite}
      />
      <EtatEnvoi envoi={envoi}>Ouvrir la session</EtatEnvoi>
    </form>
  );
}
