import { Bouton } from '../composants/Bouton.tsx';
import type { Envoi } from './useFormulaire.ts';

type Props = {
  envoi: Envoi;
  children: string;
};

export function EtatEnvoi({ envoi, children }: Props) {
  const enCours = envoi.etape === 'envoi';

  return (
    <>
      <p role="alert" className="mb-4 font-semibold text-accent">
        {envoi.etape === 'echec' && envoi.message}
      </p>
      <Bouton type="submit" aria-disabled={enCours}>
        {enCours ? 'Envoi en cours…' : children}
      </Bouton>
    </>
  );
}
