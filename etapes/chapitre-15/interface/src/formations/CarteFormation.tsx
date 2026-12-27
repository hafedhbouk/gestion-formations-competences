import { Etiquette } from '../composants/Etiquette.tsx';
import { type Formation, LIBELLES } from './formation.ts';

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
          <a href={`/formations/${id}`}>{titre}</a>
        </h2>
        <p>{presentation}</p>
      </div>
      <p className="mt-auto @lg:mt-0 @lg:shrink-0">
        <Etiquette>
          {dureeHeures} heures, {LIBELLES[domaine]}
        </Etiquette>
      </p>
    </article>
  );
}
