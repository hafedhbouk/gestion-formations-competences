import { useSuivies } from '../suivies/contexte.ts';
import { LienNavigation } from './LienNavigation.tsx';

const LIENS = [
  { adresse: '/', texte: 'Accueil' },
  { adresse: '/catalogue', texte: 'Catalogue' },
  { adresse: '/inscriptions', texte: 'Mes inscriptions' },
  { adresse: '/sessions', texte: 'Sessions' },
];

type Props = {
  adresseActive?: string;
};

export function EnTete({ adresseActive }: Props) {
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
            <LienNavigation
              key={adresse}
              adresse={adresse}
              actif={adresse === adresseActive}
            >
              {texte}
            </LienNavigation>
          ))}
        </ul>
      </nav>
      <p>Formations suivies : {suivies.length}</p>
    </header>
  );
}
