import type { ReactNode } from 'react';
import { Bouton } from '../../../etapes/chapitre-15/interface/src/composants/Bouton.tsx';
import { Etiquette } from '../../../etapes/chapitre-15/interface/src/composants/Etiquette.tsx';
import { Gabarit } from '../../../etapes/chapitre-15/interface/src/composants/Gabarit.tsx';

export type LigneSession = {
  id: string;
  formation: string;
  debut: string;
  formateur: string;
  inscrits: number;
  capacite: number;
};

function Indicateur({ nom, children }: { nom: string; children: ReactNode }) {
  return (
    <div className="carte">
      <dt>{nom}</dt>
      <dd className="text-3xl font-bold">{children}</dd>
    </div>
  );
}

type PropsRemplissage = Pick<LigneSession, 'inscrits' | 'capacite'>;

function Remplissage({ inscrits, capacite }: PropsRemplissage) {
  return (
    <label className="whitespace-nowrap">
      {inscrits} sur {capacite}{' '}
      <progress
        value={inscrits}
        max={capacite}
        className="w-24 align-middle accent-principale"
      />
    </label>
  );
}

function Ligne({ session }: { session: LigneSession }) {
  const complete = session.inscrits >= session.capacite;
  return (
    <tr>
      <th scope="row">{session.formation}</th>
      <td>{session.debut}</td>
      <td>{session.formateur}</td>
      <td>
        <Remplissage inscrits={session.inscrits} capacite={session.capacite} />
      </td>
      <td>
        <Etiquette ton={complete ? 'complete' : 'ouverte'}>
          {complete ? 'Complète' : 'Ouverte'}
        </Etiquette>
      </td>
    </tr>
  );
}

export function PageSessions({ sessions }: { sessions: LigneSession[] }) {
  const inscrits = sessions.reduce((total, s) => total + s.inscrits, 0);
  const capacite = sessions.reduce((total, s) => total + s.capacite, 0);

  return (
    <Gabarit adresseActive="/sessions">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-4">
        <h1 className="titre-page">Remplissage des sessions</h1>
        <Bouton>Ouvrir une session</Bouton>
      </div>
      <dl className="mb-8 grid gap-4 sm:grid-cols-3">
        <Indicateur nom="Sessions">{sessions.length}</Indicateur>
        <Indicateur nom="Inscriptions actives">{inscrits}</Indicateur>
        <Indicateur nom="Places restantes">{capacite - inscrits}</Indicateur>
      </dl>
      <div
        role="region"
        aria-labelledby="titre-tableau"
        tabIndex={0}
        className="overflow-x-auto"
      >
        <table className="tableau min-w-3xl">
          <caption id="titre-tableau">
            Sessions du premier semestre 2027
          </caption>
          <thead>
            <tr>
              <th scope="col">Formation</th>
              <th scope="col">Début</th>
              <th scope="col">Formateur</th>
              <th scope="col">Inscrits</th>
              <th scope="col">État</th>
            </tr>
          </thead>
          <tbody>
            {sessions.map((session) => (
              <Ligne key={session.id} session={session} />
            ))}
          </tbody>
        </table>
      </div>
    </Gabarit>
  );
}
