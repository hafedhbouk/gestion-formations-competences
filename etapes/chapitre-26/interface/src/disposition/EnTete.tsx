import { NavLink } from 'react-router';
import { useSuivies } from '../suivies/contexte.ts';

const LIENS = [
  { adresse: '/', texte: 'Accueil' },
  { adresse: '/catalogue', texte: 'Catalogue' },
];

export function EnTete() {
  const { suivies } = useSuivies();

  return (
    <header
      className="flex flex-wrap items-center justify-between gap-x-8
      gap-y-2 bg-entete p-4 text-sur-entete"
    >
      <p className="font-bold">Centre de formation</p>
      <nav aria-label="Navigation principale">
        <ul className="flex flex-wrap gap-x-4 gap-y-2">
          {LIENS.map(({ adresse, texte }) => (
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
    </header>
  );
}
