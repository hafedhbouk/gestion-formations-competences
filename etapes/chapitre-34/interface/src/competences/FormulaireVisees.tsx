import { type Competence, schemaLibelle } from '@centre/contrats/competence';
import { type SubmitEvent, useState } from 'react';
import { expliquerErreur } from '../api/erreurs.ts';
import { Bouton } from '../composants/Bouton.tsx';
import { Champ } from '../composants/Champ.tsx';
import { EtatProposition } from './EtatProposition.tsx';
import { useProposition } from './useProposition.ts';
import { useEnregistrerVisees } from './visees.ts';

type Ligne = { libelle: string; cochee: boolean; origine?: string };
type Props = { formationId: string; visees: Competence[] };

const ajouter = (lignes: Ligne[], ligne: Ligne) =>
  lignes.some((l) => l.libelle === ligne.libelle) ? lignes : [...lignes, ligne];

export function FormulaireVisees({ formationId, visees }: Props) {
  const [lignes, setLignes] = useState<Ligne[]>(() =>
    visees.map(({ libelle }) => ({ libelle, cochee: true })),
  );
  const [erreurs, setErreurs] = useState<string[]>();
  const envoi = useEnregistrerVisees(formationId);

  // Une proposition arrive décochée : c'est la personne qui choisit.
  const { etat, demander, arreter } = useProposition(
    formationId,
    ({ libelle, connue }) => {
      const origine = connue ? 'déjà au catalogue' : "proposée par l'IA";
      const ligne = { libelle, cochee: false, origine };
      setLignes((avant) => ajouter(avant, ligne));
    },
  );
  const enAttente = etat.etape === 'attente';

  function cocher(libelle: string, cochee: boolean) {
    envoi.reset();
    setLignes((avant) =>
      avant.map((l) => (l.libelle === libelle ? { ...l, cochee } : l)),
    );
  }

  function saisir(evenement: SubmitEvent<HTMLFormElement>) {
    evenement.preventDefault();
    const formulaire = evenement.currentTarget;
    const saisie = new FormData(formulaire).get('libelle');
    const resultat = schemaLibelle.safeParse(saisie);
    setErreurs(resultat.error?.issues.map(({ message }) => message));
    if (!resultat.success) return;
    envoi.reset();
    setLignes((avant) =>
      ajouter(avant, { libelle: resultat.data, cochee: true }),
    );
    formulaire.reset();
  }

  const cochees = lignes.filter((l) => l.cochee).map((l) => l.libelle);

  return (
    <>
      <Bouton
        variante="secondaire"
        onClick={() => (enAttente ? arreter() : void demander())}
      >
        {enAttente ? 'Arrêter' : 'Proposer des compétences'}
      </Bouton>
      <EtatProposition etat={etat} />
      <fieldset className="mb-6">
        <legend className="font-semibold">Compétences visées</legend>
        {lignes.length === 0 && <p>Aucune compétence pour le moment.</p>}
        {lignes.map(({ libelle, cochee, origine }) => (
          <label key={libelle} className="flex items-center gap-3 py-1">
            <input
              type="checkbox"
              className="size-6 accent-principale"
              checked={cochee}
              onChange={(e) => cocher(libelle, e.target.checked)}
            />
            <span>
              {libelle} {origine && <small>({origine})</small>}
            </span>
          </label>
        ))}
      </fieldset>
      <form noValidate onSubmit={saisir}>
        <Champ libelle="Autre compétence" name="libelle" erreurs={erreurs} />
        <Bouton type="submit" variante="secondaire">
          Ajouter
        </Bouton>
      </form>
      <p role="alert" className="erreur my-4">
        {envoi.error && expliquerErreur(envoi.error)}
      </p>
      <Bouton
        aria-disabled={envoi.isPending}
        onClick={() => !envoi.isPending && envoi.mutate(cochees)}
      >
        Enregistrer la liste cochée
      </Bouton>
      <p role="status" className="my-4 font-semibold text-succes">
        {envoi.isSuccess && 'La liste est enregistrée.'}
      </p>
    </>
  );
}
