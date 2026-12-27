import { memo, Profiler, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { MemoryRouter } from 'react-router';
import { CarteFormation } from '../../etapes/chapitre-19/interface/src/formations/CarteFormation.tsx';
import type { Formation } from '../../etapes/chapitre-19/interface/src/formations/formation.ts';
import {
  filtrer,
  SANS_FILTRE,
} from '../../etapes/chapitre-19/interface/src/formations/filtres.ts';
import { FournisseurSuivies } from '../../etapes/chapitre-19/interface/src/suivies/FournisseurSuivies.tsx';

// mesure.html?nombre=3000&version=memo
const parametres = new URLSearchParams(location.search);
const nombre = Number(parametres.get('nombre') ?? 3000);
const version = parametres.get('version') ?? 'simple';

const FORMATIONS = Array.from({ length: nombre }, (_, i): Formation => ({
  id: `f${i}`,
  titre: `Formation ${i}`,
  domaine: 'donnees',
  dureeHeures: 14,
  presentation: 'Une phrase de présentation.',
}));

const CarteMemo = memo(CarteFormation);
const Carte = version === 'simple' ? CarteFormation : CarteMemo;

const Grille = memo(function Grille({ texte }: { texte: string }) {
  const visibles = filtrer(FORMATIONS, { ...SANS_FILTRE, texte }, []);
  const affichees = version === 'pages' ? visibles.slice(0, 24) : visibles;
  return affichees.map((f) => <Carte key={f.id} formation={f} />);
});

function Essai() {
  const [texte, setTexte] = useState('');

  return (
    <>
      <input
        aria-label="Rechercher"
        value={texte}
        onChange={(e) => setTexte(e.target.value)}
      />
      <Profiler
        id="grille"
        onRender={(_id, phase, duree) =>
          console.log(`${phase} ${duree.toFixed(1)}`)
        }
      >
        <Grille texte={texte} />
      </Profiler>
    </>
  );
}

createRoot(document.querySelector('#root')!).render(
  <MemoryRouter>
    <FournisseurSuivies>
      <Essai />
    </FournisseurSuivies>
  </MemoryRouter>,
);
