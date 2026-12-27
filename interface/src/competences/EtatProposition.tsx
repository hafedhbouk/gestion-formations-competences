import type { EtatProposition as Etat } from './useProposition.ts';

function resumer(etat: Etat): string {
  if (etat.etape === 'attente') return 'Le modèle prépare une proposition…';
  if (etat.etape !== 'fini') return '';

  const { fin, nombre } = etat;
  const debut =
    fin.source === 'catalogue'
      ? "Le modèle n'a pas répondu."
      : fin.complete
        ? 'La proposition est terminée.'
        : 'La réponse est incomplète.';
  return nombre > 0
    ? `${debut} Vérifiez chaque ligne avant de la cocher.`
    : `${debut} Rien à proposer : saisissez les compétences.`;
}

type Props = {
  etat: Etat;
};

export function EtatProposition({ etat }: Props) {
  return (
    <>
      <p role="status" className="my-4">
        {resumer(etat)}
      </p>
      <p role="alert" className="erreur">
        {etat.etape === 'erreur' && etat.message}
      </p>
    </>
  );
}
