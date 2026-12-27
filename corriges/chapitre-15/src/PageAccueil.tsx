import { Etiquette } from '../../../etapes/chapitre-15/interface/src/composants/Etiquette.tsx';
import { Gabarit } from '../../../etapes/chapitre-15/interface/src/composants/Gabarit.tsx';
import {
  type Formation,
  LIBELLES,
} from '../../../etapes/chapitre-15/interface/src/formations/formation.ts';

type PropsCarte = {
  formation: Formation;
  titre?: 'h2' | 'h3';
};

export function CarteFormation({ formation, titre: Titre = 'h2' }: PropsCarte) {
  return (
    <article
      className="carte flex h-full flex-col items-start gap-2
      @lg:flex-row @lg:items-center @lg:justify-between @lg:gap-8"
    >
      <div>
        <Titre className="mb-2 text-xl font-bold">
          <a href={`/formations/${formation.id}`}>{formation.titre}</a>
        </Titre>
        <p>{formation.presentation}</p>
      </div>
      <p className="mt-auto @lg:mt-0 @lg:shrink-0">
        <Etiquette>
          {formation.dureeHeures} heures, {LIBELLES[formation.domaine]}
        </Etiquette>
      </p>
    </article>
  );
}

export function PageAccueil({ prochaines }: { prochaines: Formation[] }) {
  return (
    <Gabarit adresseActive="/">
      <h1 className="titre-page">
        Développer ses compétences, session après session
      </h1>
      <section aria-labelledby="titre-catalogue">
        <h2 id="titre-catalogue" className="titre-section">
          Prochaines formations
        </h2>
        <ul role="list" className="mb-4 grid gap-4">
          {prochaines.map((formation) => (
            <li key={formation.id} className="@container">
              <CarteFormation formation={formation} titre="h3" />
            </li>
          ))}
        </ul>
        <p>
          <a href="/catalogue">Voir tout le catalogue</a>
        </p>
      </section>
    </Gabarit>
  );
}
