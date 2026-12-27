// @vitest-environment jsdom
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import {
  act,
  cleanup,
  fireEvent,
  render,
  renderHook,
  screen,
  waitFor,
} from '@testing-library/react';
import type { ReactNode } from 'react';
import { MemoryRouter } from 'react-router';
import { afterEach, expect, test, vi } from 'vitest';
import { App } from '../../../etapes/chapitre-18/interface/src/App.tsx';
import { FournisseurSuivies } from '../../../etapes/chapitre-18/interface/src/suivies/FournisseurSuivies.tsx';
import { CLE, type MonInscription, useAnnuler } from './annulation.ts';
import { LienFormation } from './LienFormation.tsx';
import { SessionsAnnulables } from './SessionsAnnulables.tsx';
import { changerTri, lireTri, trier } from './tri.ts';

const FORMATIONS = [
  { id: 'f1', titre: 'SQL', domaine: 'donnees', dureeHeures: 14 },
  { id: 'f4', titre: 'Git', domaine: 'developpement', dureeHeures: 7 },
  { id: 'f6', titre: 'Graphiques', domaine: 'donnees', dureeHeures: 7 },
].map((f) => ({ ...f, presentation: '' })) as Parameters<typeof trier>[0];

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

function fausseApi() {
  const api = vi.fn(async (adresse: string) => {
    const id = adresse.split('/').at(-1);
    return Response.json(
      adresse.endsWith('/formations')
        ? FORMATIONS
        : FORMATIONS.find((f) => f.id === id),
    );
  });
  vi.stubGlobal('fetch', api);
  return api;
}

function preparer(adresse = '/') {
  const client = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });
  const wrapper = ({ children }: { children: ReactNode }) => (
    <QueryClientProvider client={client}>
      <MemoryRouter initialEntries={[adresse]} useTransitions={false}>
        <FournisseurSuivies>{children}</FournisseurSuivies>
      </MemoryRouter>
    </QueryClientProvider>
  );
  return { client, wrapper };
}

test('exercice 2 : l’adresse décide de l’écran', async () => {
  fausseApi();
  const { wrapper } = preparer('/catalogue?domaine=donnees&q=sql');
  render(<App />, { wrapper });
  await screen.findByText('Formations affichées : 1 sur 3');
  expect(screen.queryByText('Git')).toBeNull();
});

test('exercice 3 : le tri se lit et s’écrit dans l’adresse', () => {
  const depart = new URLSearchParams('q=git&tri=prix');
  expect(lireTri(depart)).toBe('titre');
  const suivants = changerTri(depart, 'duree');
  expect(suivants.toString()).toBe('q=git&tri=duree');
  expect(changerTri(suivants, 'titre').toString()).toBe('q=git');
  expect(trier(FORMATIONS, 'duree').map((f) => f.titre)).toEqual([
    'Git',
    'Graphiques',
    'SQL',
  ]);
});

test('exercice 4 : la réponse tardive est ignorée', async () => {
  const reponses = new Map<string, (liste: string[]) => void>();
  const signaux = new Map<string, AbortSignal>();
  const charger = (id: string, signal: AbortSignal) => {
    signaux.set(id, signal);
    return new Promise<string[]>((suite) => reponses.set(id, suite));
  };
  const { rerender } = render(
    <SessionsAnnulables formationId="f1" charger={charger} />,
  );
  rerender(<SessionsAnnulables formationId="f3" charger={charger} />);
  expect(signaux.get('f1')?.aborted).toBe(true);
  await act(async () => reponses.get('f3')?.(['24 mai']));
  await act(async () => reponses.get('f1')?.(['12 avril']));
  expect(screen.getByText('24 mai')).toBeDefined();
});

test('exercice 5 : une seule demande pour deux survols', async () => {
  const api = fausseApi();
  const { client, wrapper } = preparer();
  render(<LienFormation id="f1" titre="SQL" />, { wrapper });
  fireEvent.mouseEnter(screen.getByRole('link'));
  await waitFor(() =>
    expect(client.getQueryData(['formations', 'f1'])).toBeDefined(),
  );
  fireEvent.focus(screen.getByRole('link'));
  expect(api).toHaveBeenCalledTimes(1);
});

test('exercice 6 : un échec rétablit l’inscription', async () => {
  const { client, wrapper } = preparer();
  const liste: MonInscription[] = [
    { id: 'i1', titre: 'SQL', statut: 'active' },
  ];
  client.setQueryData(CLE, liste);
  let refuser = (_: Error) => {};
  const annuler = () =>
    new Promise<void>((_, rejeter) => {
      refuser = rejeter;
    });
  const { result } = renderHook(() => useAnnuler(annuler), { wrapper });
  const statut = () =>
    client.getQueryData<MonInscription[]>(CLE)?.map((i) => i.statut);

  act(() => result.current.mutate('i1'));
  await waitFor(() => expect(statut()).toEqual(['annulee']));
  await act(async () => refuser(new Error('panne')));
  await waitFor(() => expect(statut()).toEqual(['active']));
});
