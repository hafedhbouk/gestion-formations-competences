import { Champ } from '../composants/Champ.tsx';
import { ZoneTexte } from '../composants/ZoneTexte.tsx';
import { Confirmation } from '../formulaires/Confirmation.tsx';
import { EtatEnvoi } from '../formulaires/EtatEnvoi.tsx';
import { type Issue, useFormulaire } from '../formulaires/useFormulaire.ts';
import type { SessionProposee } from '../sessions/session.ts';
import { ChoixSession } from './ChoixSession.tsx';
import { type DemandeInscription, schemaInscription } from './schema.ts';

type Props = {
  sessions: SessionProposee[];
  sessionChoisie?: string | undefined;
  envoyer: (demande: DemandeInscription) => Promise<Issue>;
};

export function FormulaireInscription({
  sessions,
  sessionChoisie,
  envoyer,
}: Props) {
  const { erreurs, envoi, soumettre } = useFormulaire(
    schemaInscription,
    envoyer,
  );

  if (envoi.etape === 'succes') {
    return <Confirmation>{envoi.message}</Confirmation>;
  }

  return (
    <form noValidate onSubmit={(e) => void soumettre(e)}>
      <ChoixSession
        sessions={sessions}
        choisie={sessionChoisie}
        erreurs={erreurs.sessionId}
      />
      <fieldset className="carte mb-8">
        <legend className="px-2 font-bold">Vos coordonnées</legend>
        <div className="flex flex-wrap gap-x-4">
          <Champ
            libelle="Prénom"
            name="prenom"
            autoComplete="given-name"
            required
            erreurs={erreurs.prenom}
          />
          <Champ
            libelle="Nom"
            name="nom"
            autoComplete="family-name"
            required
            erreurs={erreurs.nom}
          />
        </div>
        <Champ
          libelle="Adresse électronique"
          name="courriel"
          type="email"
          autoComplete="email"
          required
          aide="Elle sert à confirmer votre place."
          erreurs={erreurs.courriel}
        />
      </fieldset>
      <ZoneTexte
        libelle="Votre objectif (facultatif)"
        name="objectif"
        rows={4}
        erreurs={erreurs.objectif}
      />
      <EtatEnvoi envoi={envoi}>Demander une place</EtatEnvoi>
    </form>
  );
}
