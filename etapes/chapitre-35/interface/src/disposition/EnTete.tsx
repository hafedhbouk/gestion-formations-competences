import type { Role } from '@centre/contrats/compte';
import { useState } from 'react';
import { NavLink, useNavigate } from 'react-router';
import { seDeconnecter } from '../api/acces.ts';
import { expliquerErreur } from '../api/erreurs.ts';
import { useCompte } from '../connexion/useCompte.ts';
import { useSuivies } from '../suivies/contexte.ts';

const LIENS = [
  { adresse: '/', texte: 'Accueil' },
  { adresse: '/catalogue', texte: 'Catalogue' },
];

const LIENS_DU_ROLE: Record<Role, { adresse: string; texte: string }> = {
  apprenant: { adresse: '/mes-inscriptions', texte: 'Mes inscriptions' },
  formateur: { adresse: '/mes-sessions', texte: 'Mes sessions' },
  responsable: { adresse: '/sessions', texte: 'Sessions' },
  administrateur: { adresse: '/comptes', texte: 'Comptes' },
};
const CONNEXION = { adresse: '/connexion', texte: 'Se connecter' };

export function EnTete() {
  const { suivies } = useSuivies();
  const compte = useCompte();
  const naviguer = useNavigate();
  const [echec, setEchec] = useState('');
  const liens =
    compte === undefined
      ? LIENS
      : [...LIENS, compte ? LIENS_DU_ROLE[compte.role] : CONNEXION];

  async function quitter() {
    try {
      await seDeconnecter();
      setEchec('');
      void naviguer('/');
    } catch (erreur) {
      setEchec(expliquerErreur(erreur));
    }
  }

  return (
    <header
      className="flex flex-wrap items-center justify-between gap-x-8
      gap-y-2 bg-entete p-4 text-sur-entete print:hidden"
    >
      <p className="font-bold">Centre de formation</p>
      <nav aria-label="Navigation principale">
        <ul className="flex flex-wrap gap-x-4 gap-y-2">
          {liens.map(({ adresse, texte }) => (
            <li key={adresse}>
              <NavLink
                to={adresse}
                className="inline-block py-1 text-sur-entete outline-current
                  aria-[current=page]:font-bold"
              >
                {texte}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
      <p>Formations suivies : {suivies.length}</p>
      {compte && (
        <p>
          {compte.nom}{' '}
          <button
            type="button"
            className="cursor-pointer underline"
            onClick={() => void quitter()}
          >
            Se déconnecter
          </button>
        </p>
      )}
      {echec && <p role="alert">{echec}</p>}
    </header>
  );
}
