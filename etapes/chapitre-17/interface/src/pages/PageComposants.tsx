import { Bouton } from '../composants/Bouton.tsx';
import { Champ } from '../composants/Champ.tsx';
import { Etiquette } from '../composants/Etiquette.tsx';
import { Gabarit } from '../composants/Gabarit.tsx';
import { CarteFormation } from '../formations/CarteFormation.tsx';
import type { Formation } from '../formations/formation.ts';

const EXEMPLE: Formation = {
  id: 'exemple',
  titre: 'Titre de la formation',
  domaine: 'conception',
  dureeHeures: 14,
  presentation: 'Une phrase de présentation.',
};

export function PageComposants() {
  return (
    <Gabarit>
      <h1 className="titre-page">Composants</h1>

      <section aria-labelledby="titre-boutons" className="mb-8">
        <h2 id="titre-boutons" className="titre-section">
          Boutons
        </h2>
        <div className="flex flex-wrap gap-4">
          <Bouton>Action principale</Bouton>
          <Bouton variante="secondaire">Action secondaire</Bouton>
          <Bouton disabled>Indisponible</Bouton>
        </div>
      </section>

      <section aria-labelledby="titre-etiquettes" className="mb-8">
        <h2 id="titre-etiquettes" className="titre-section">
          Étiquettes
        </h2>
        <p className="flex flex-wrap gap-4">
          <Etiquette>14 heures</Etiquette>
          <Etiquette ton="ouverte">5 places</Etiquette>
          <Etiquette ton="complete">Complète</Etiquette>
        </p>
      </section>

      <section aria-labelledby="titre-champ" className="mb-8">
        <h2 id="titre-champ" className="titre-section">
          Champ
        </h2>
        <Champ
          type="email"
          name="courriel"
          autoComplete="email"
          required
          libelle="Adresse électronique"
          aide="Elle sert à confirmer votre place."
          erreurs={['Indiquez une adresse comme nom@domaine.example.']}
        />
      </section>

      <section className="@container">
        <CarteFormation formation={EXEMPLE} />
      </section>
    </Gabarit>
  );
}
