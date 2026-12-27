import type { MonInscription } from '@centre/contrats/inscription';
import { Link } from 'react-router';
import { expliquerErreur } from '../api/erreurs.ts';
import { BoutonAttestation } from '../attestations/BoutonAttestation.tsx';
import { Bouton } from '../composants/Bouton.tsx';
import { Etiquette } from '../composants/Etiquette.tsx';
import { formaterJour } from '../sessions/dates.ts';
import { useAnnuler } from './requetes.ts';

const TONS = {
  active: 'ouverte',
  en_attente: 'complete',
  annulee: 'neutre',
} as const;

const decrire = ({ statut, rang }: MonInscription) =>
  ({
    active: 'Inscription active',
    en_attente: `En attente, rang ${rang}`,
    annulee: 'Inscription annulée',
  })[statut];

type Props = {
  inscription: MonInscription;
  jour: string;
};

export function CarteInscription({ inscription, jour }: Props) {
  const { id, statut, session } = inscription;
  const { debut, fin, formation } = session;
  const annulation = useAnnuler();
  const enAttente = statut === 'en_attente';

  return (
    <li className="carte flex flex-wrap items-center justify-between gap-4">
      <div>
        <h3 className="text-xl font-bold">
          <Link to={`/formations/${formation.id}`}>{formation.titre}</Link>
        </h3>
        <p className="mb-2">{formaterJour(debut)}</p>
        <Etiquette ton={TONS[statut]}>{decrire(inscription)}</Etiquette>
        <p role="alert" className="erreur">
          {annulation.error && expliquerErreur(annulation.error)}
        </p>
      </div>
      {statut !== 'annulee' && jour < debut && (
        <Bouton
          variante="secondaire"
          aria-disabled={annulation.isPending}
          onClick={() => annulation.isPending || annulation.mutate(id)}
        >
          {enAttente ? "Quitter la liste d'attente" : "Annuler l'inscription"}
          <span className="sr-only">
            {' '}
            à {formation.titre}, {formaterJour(debut)}
          </span>
        </Bouton>
      )}
      {statut === 'active' && jour > fin && (
        <BoutonAttestation sessionId={session.id} titre={formation.titre} />
      )}
    </li>
  );
}
