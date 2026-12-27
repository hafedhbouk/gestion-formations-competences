import type { Formation } from '@centre/contrats/formation';
import { Link } from 'react-router';
import { Etiquette } from '../composants/Etiquette.tsx';
import { BoutonSuivre } from '../suivies/BoutonSuivre.tsx';
import { LIBELLES } from './formation.ts';

type Props = {
  formation: Formation;
};

export function CarteFormation({ formation }: Props) {
  const { id, titre, domaine, dureeHeures, presentation } = formation;

  return (
    <article
      className="carte flex h-full flex-col items-start gap-2
      @lg:flex-row @lg:items-center @lg:justify-between @lg:gap-8"
    >
      <div>
        <h2 className="mb-2 text-xl font-bold">
          <Link to={`/formations/${id}`}>{titre}</Link>
        </h2>
        <p>{presentation}</p>
      </div>
      <div
        className="mt-auto flex flex-wrap items-center gap-2 @lg:mt-0
        @lg:shrink-0"
      >
        <Etiquette>
          {dureeHeures} heures, {LIBELLES[domaine]}
        </Etiquette>
        <BoutonSuivre formation={formation} />
      </div>
    </article>
  );
}
