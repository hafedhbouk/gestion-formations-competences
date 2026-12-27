import type { Compte } from '@centre/contrats/compte';
import { ecrireBloc } from '@centre/contrats/flux';
import { screen } from '@testing-library/react';
import { http, HttpResponse } from 'msw/http';
import { expect, test } from 'vitest';
import { ouvrir } from '../tests/ouvrir.tsx';
import { API, serveur } from '../tests/serveur.ts';

const SALMA: Compte = {
  id: 'u1',
  nom: 'Salma Rekik',
  courriel: 'u1@centre.example',
  role: 'responsable',
};
const VISEES = `${API}/formations/f4/competences`;
const FUSION = 'Résoudre un conflit de fusion';
const HISTORIQUE = 'Lire un historique Git';

// Le test dicte les blocs un à un, puis ferme le flux.
function ouvrirFlux() {
  let sortie!: ReadableStreamDefaultController<Uint8Array>;
  const corps = new ReadableStream<Uint8Array>({
    start: (controleur) => void (sortie = controleur),
  });
  const coder = new TextEncoder();
  return {
    corps,
    dire: (nom: string, donnees: unknown) =>
      sortie.enqueue(coder.encode(ecrireBloc(nom, donnees))),
    fermer: () => sortie.close(),
  };
}

function preparer(reponse: () => Response) {
  serveur.use(
    http.get(VISEES, () => HttpResponse.json([{ id: 'c3', libelle: FUSION }])),
    http.post(`${VISEES}/proposition`, reponse),
  );
  return ouvrir('/formations/f4/competences', SALMA);
}
const proposer = () =>
  screen.findByRole('button', { name: 'Proposer des compétences' });

test('affiche chaque proposition, décochée, dès son arrivée', async () => {
  const flux = ouvrirFlux();
  let recu: unknown;
  serveur.use(
    http.put(VISEES, async ({ request }) => {
      recu = await request.json();
      return HttpResponse.json([]);
    }),
  );
  const personne = preparer(() => new HttpResponse(flux.corps));
  await personne.click(await proposer());
  screen.getByRole('button', { name: 'Arrêter' });

  flux.dire('competence', { libelle: HISTORIQUE, connue: false });
  const nouvelle = await screen.findByRole('checkbox', {
    name: `${HISTORIQUE} (proposée par l'IA)`,
  });
  expect(nouvelle).toHaveProperty('checked', false);
  screen.getByText(/prépare une proposition/);

  flux.dire('fin', { source: 'modele', complete: true });
  flux.fermer();
  await screen.findByText(/est terminée/);

  await personne.click(nouvelle);
  await personne.click(screen.getByRole('checkbox', { name: FUSION }));
  await personne.click(screen.getByRole('button', { name: /Enregistrer/ }));
  await screen.findByText('La liste est enregistrée.');
  expect(recu).toEqual({ libelles: [HISTORIQUE] });
});

test('dit que la proposition vient du catalogue', async () => {
  const flux = ouvrirFlux();
  const personne = preparer(() => new HttpResponse(flux.corps));
  await personne.click(await proposer());
  flux.dire('competence', { libelle: HISTORIQUE, connue: true });
  flux.dire('fin', { source: 'catalogue', complete: true });

  await screen.findByText(/n'a pas répondu/);
});

test('garde les propositions reçues quand le flux casse', async () => {
  const flux = ouvrirFlux();
  const personne = preparer(() => new HttpResponse(flux.corps));
  await personne.click(await proposer());
  flux.dire('competence', { libelle: HISTORIQUE, connue: false });
  flux.fermer();

  await screen.findByText(/rencontre un problème/);
  screen.getByRole('checkbox', {
    name: `${HISTORIQUE} (proposée par l'IA)`,
  });
});

test('explique une limite atteinte', async () => {
  const personne = preparer(() =>
    HttpResponse.json({ motif: 'http-429', message: '' }, { status: 429 }),
  );
  await personne.click(await proposer());

  await screen.findByText(/Trop de demandes/);
});

test('permet d’ajouter et d’arrêter', async () => {
  const flux = ouvrirFlux();
  const personne = preparer(() => new HttpResponse(flux.corps));
  await personne.click(await proposer());
  await personne.click(screen.getByRole('button', { name: 'Arrêter' }));
  await proposer();

  await personne.type(screen.getByLabelText('Autre compétence'), 'Lire');
  await personne.click(screen.getByRole('button', { name: 'Ajouter' }));
  screen.getByText('Cinq caractères au moins.');

  await personne.type(screen.getByLabelText('Autre compétence'), ' un plan');
  await personne.click(screen.getByRole('button', { name: 'Ajouter' }));
  expect(screen.getByRole('checkbox', { name: 'Lire un plan' })).toHaveProperty(
    'checked',
    true,
  );
});
