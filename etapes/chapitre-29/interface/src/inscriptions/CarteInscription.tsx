import type { MonInscription } from '@centre/contrats/inscription';
import { Link } from 'react-router';
import { expliquerErreur } from '../api/erreurs.ts';
import { Bouton } from '../composants/Bouton.tsx';
import { Etiquette } from '../composants/Etiquette.tsx';
import { formaterJour } from '../sessions/dates.ts';
import { useAnnuler } from './requetes.ts';

type Props = {
  inscription: MonInscription;
  jour: string;
};

export function CarteInscription({ inscription, jour }: Props) {
  const { id, statut, session } = inscription;
  const { debut, formation } = session;
  const annulation = useAnnuler();
  const active = statut === 'active';

  return (
    <li className="carte flex flex-wrap items-center justify-between gap-4">
      <div>
        <h3 className="text-xl font-bold">
          <Link to={`/formations/${formation.id}`}>{formation.titre}</Link>
        </h3>
        <p className="mb-2">{formaterJour(debut)}</p>
        <Etiquette ton={active ? 'ouverte' : 'neutre'}>
          {active ? 'Inscription active' : 'Inscription annulée'}
        </Etiquette>
        <p role="alert" className="erreur">
          {annulation.error && expliquerErreur(annulation.error)}
        </p>
      </div>
      {active && jour < debut && (
        <Bouton
          variante="secondaire"
          aria-disabled={annulation.isPending}
          onClick={() => annulation.isPending || annulation.mutate(id)}
        >
          Annuler l'inscription
          <span className="sr-only">
            {' '}
            à {formation.titre}, {formaterJour(debut)}
          </span>
        </Bouton>
      )}
    </li>
  );
}
