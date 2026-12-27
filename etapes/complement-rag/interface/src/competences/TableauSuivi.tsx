import type { SuiviSession } from '@centre/contrats/competence';
import { expliquerErreur } from '../api/erreurs.ts';
import { useChangerAcquis } from './requetes.ts';

type Props = {
  suivi: SuiviSession;
};

export function TableauSuivi({ suivi }: Props) {
  const { session, terminee, competences, apprenants } = suivi;
  const { mutate, isPending, variables, error } = useChangerAcquis(session.id);

  // Pendant l'envoi, la case montre déjà le choix de la personne.
  const estAcquise = (qui: string, quoi: string, acquises: string[]) =>
    isPending &&
    variables.apprenantId === qui &&
    variables.competenceId === quoi
      ? variables.acquise
      : acquises.includes(quoi);

  return (
    <>
      <p role="alert" className="erreur mb-2">
        {error && expliquerErreur(error)}
      </p>
      <div className="overflow-x-auto">
        <table className="tableau">
          <caption>Compétences acquises par chaque inscrit</caption>
          <thead>
            <tr>
              <th scope="col">Apprenant</th>
              {competences.map(({ id, libelle }) => (
                <th key={id} scope="col">
                  {libelle}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {apprenants.map(({ id, nom, acquises }) => (
              <tr key={id}>
                <th scope="row">{nom}</th>
                {competences.map(({ id: competenceId, libelle }) => (
                  <td key={competenceId}>
                    <input
                      type="checkbox"
                      aria-label={`${libelle}, ${nom}`}
                      className="size-6 accent-principale"
                      checked={estAcquise(id, competenceId, acquises)}
                      disabled={!terminee}
                      onChange={(e) => {
                        if (isPending) return;
                        const acquise = e.target.checked;
                        mutate({ apprenantId: id, competenceId, acquise });
                      }}
                    />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
