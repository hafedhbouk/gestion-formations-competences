import type { SessionProposee } from '@centre/contrats/session';
import { Confirmation } from '../formulaires/Confirmation.tsx';
import { EtatEnvoi } from '../formulaires/EtatEnvoi.tsx';
import { useFormulaire } from '../formulaires/useFormulaire.ts';
import { ChoixSession } from './ChoixSession.tsx';
import { type Demande, schemaDemande } from './schema.ts';

type Props = {
  sessions: SessionProposee[];
  sessionChoisie?: string | undefined;
  envoyer: (demande: Demande) => Promise<string>;
};

export function FormulaireInscription({
  sessions,
  sessionChoisie,
  envoyer,
}: Props) {
  const { erreurs, envoi, soumettre } = useFormulaire(schemaDemande, envoyer);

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
      <EtatEnvoi envoi={envoi}>Demander une place</EtatEnvoi>
    </form>
  );
}
