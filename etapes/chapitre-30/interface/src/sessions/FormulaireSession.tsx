import type { Personne } from '@centre/contrats/compte';
import type { NouvelleSession } from '@centre/contrats/session';
import { useState } from 'react';
import { Champ } from '../composants/Champ.tsx';
import { Liste } from '../composants/Liste.tsx';
import { Confirmation } from '../formulaires/Confirmation.tsx';
import { EtatEnvoi } from '../formulaires/EtatEnvoi.tsx';
import { useFormulaire } from '../formulaires/useFormulaire.ts';
import { compterJours } from './dates.ts';
import { creerSchemaSession } from './schema.ts';

type Props = {
  aujourdHui: () => string;
  formateurs: Personne[];
  envoyer: (session: NouvelleSession) => Promise<string>;
};

export function FormulaireSession({ aujourdHui, formateurs, envoyer }: Props) {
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
      <Liste
        libelle="Formateur"
        name="formateurId"
        aide="Il verra les inscrits et validera leurs compétences."
        erreurs={erreurs.formateurId}
      >
        <option value="">À choisir plus tard</option>
        {formateurs.map(({ id, nom }) => (
          <option key={id} value={id}>
            {nom}
          </option>
        ))}
      </Liste>
      <EtatEnvoi envoi={envoi}>Ouvrir la session</EtatEnvoi>
    </form>
  );
}
