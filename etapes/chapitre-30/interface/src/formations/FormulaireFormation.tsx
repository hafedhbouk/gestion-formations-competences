import type { NouvelleFormation } from '@centre/contrats/formation';
import { Champ } from '../composants/Champ.tsx';
import { Liste } from '../composants/Liste.tsx';
import { ZoneTexte } from '../composants/ZoneTexte.tsx';
import { Confirmation } from '../formulaires/Confirmation.tsx';
import { EtatEnvoi } from '../formulaires/EtatEnvoi.tsx';
import { useFormulaire } from '../formulaires/useFormulaire.ts';
import { LIBELLES, schemaSaisieFormation } from './formation.ts';

type Props = {
  envoyer: (formation: NouvelleFormation) => Promise<string>;
};

export function FormulaireFormation({ envoyer }: Props) {
  const { erreurs, envoi, soumettre } = useFormulaire(
    schemaSaisieFormation,
    envoyer,
  );

  if (envoi.etape === 'succes') {
    return <Confirmation>{envoi.message}</Confirmation>;
  }

  return (
    <form noValidate onSubmit={(e) => void soumettre(e)}>
      <Champ libelle="Titre" name="titre" required erreurs={erreurs.titre} />
      <div className="flex flex-wrap gap-x-4">
        <Liste
          libelle="Domaine"
          name="domaine"
          required
          erreurs={erreurs.domaine}
        >
          <option value="">Choisir…</option>
          {Object.entries(LIBELLES).map(([domaine, libelle]) => (
            <option key={domaine} value={domaine}>
              {libelle}
            </option>
          ))}
        </Liste>
        <Champ
          libelle="Durée en heures"
          name="dureeHeures"
          inputMode="numeric"
          required
          erreurs={erreurs.dureeHeures}
        />
      </div>
      <ZoneTexte
        libelle="Présentation"
        name="presentation"
        rows={4}
        required
        erreurs={erreurs.presentation}
      />
      <EtatEnvoi envoi={envoi}>Créer la formation</EtatEnvoi>
    </form>
  );
}
