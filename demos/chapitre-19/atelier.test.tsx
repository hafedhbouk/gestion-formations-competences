// @vitest-environment jsdom
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { delay } from 'msw';
import { http, HttpResponse } from 'msw/http';
import { setupServer } from 'msw/node';
import { Profiler, type ReactNode } from 'react';
import { afterAll, afterEach, beforeAll, describe, expect, it } from 'vitest';
import * as correction from './correction.tsx';
import * as reponse from './reponse.tsx';

const ADRESSE = 'http://localhost/api/formations/:id/sessions';
const session = (id: string, debut: string, placesRestantes: number) => ({
  id,
  debut,
  fin: debut,
  placesRestantes,
});
const SQL = [session('s2', '2027-03-15', 0), session('s3', '2027-04-12', 5)];
const REACT = [session('s6', '2027-05-24', 6)];

const serveur = setupServer(
  http.get(ADRESSE, async ({ params }) => {
    if (params['id'] === 'f1') await delay(100);
    return HttpResponse.json(params['id'] === 'f1' ? SQL : REACT);
  }),
);

beforeAll(() => serveur.listen());
afterEach(() => {
  cleanup();
  serveur.resetHandlers();
});
afterAll(() => serveur.close());

const VERSIONS = [
  ['réponse', reponse.ListeSessions],
  ['correction', correction.ListeSessions],
] as const;

describe.each(VERSIONS)('%s', (_, ListeSessions) => {
  function afficher(formationId = 'f1') {
    const client = new QueryClient({
      defaultOptions: { queries: { retry: false } },
    });
    const wrapper = ({ children }: { children: ReactNode }) => (
      <QueryClientProvider client={client}>{children}</QueryClientProvider>
    );
    const vues: string[] = [];
    const noter = () => vues.push(document.body.textContent);
    const element = (id: string) => (
      <Profiler id="liste" onRender={noter}>
        <ListeSessions formationId={id} />
      </Profiler>
    );
    const { rerender } = render(element(formationId), { wrapper });
    return { vues, changer: (id: string) => rerender(element(id)) };
  }

  it('affiche les sessions', async () => {
    afficher();
    expect(await screen.findByText(/2027-04-12/)).toBeDefined();
  });

  it('filtre les sessions complètes', async () => {
    afficher();
    await userEvent.click(await screen.findByRole('checkbox'));
    expect(screen.getAllByRole('listitem')).toHaveLength(1);
  });

  it('n’annonce jamais zéro session', async () => {
    const { vues } = afficher();
    await screen.findByText(/2027-04-12/);
    expect(vues.filter((v) => v.includes('affichées : 0'))).toEqual([]);
  });

  it('laisse la note sur sa session', async () => {
    afficher();
    const note = await screen.findByLabelText('Note du 2027-04-12');
    await userEvent.type(note, 'Salle 1');
    await userEvent.click(screen.getByRole('checkbox'));
    const suite = screen.getByLabelText<HTMLInputElement>(/2027-04-12/);
    expect(suite.value).toBe('Salle 1');
  });

  it('signale une panne', async () => {
    serveur.use(http.get(ADRESSE, () => HttpResponse.error()));
    afficher();
    expect(await screen.findByRole('alert')).toBeDefined();
  });

  it('résiste à un code 503', async () => {
    const corps = { message: 'Maintenance' };
    serveur.use(
      http.get(ADRESSE, () => HttpResponse.json(corps, { status: 503 })),
    );
    afficher();
    expect(await screen.findByRole('alert')).toBeDefined();
  });

  it('ignore une réponse tardive', async () => {
    const { changer } = afficher('f1');
    changer('f3');
    await screen.findByText(/2027-05-24/);
    await new Promise((suite) => setTimeout(suite, 200));
    expect(screen.queryByText(/2027-05-24/)).not.toBeNull();
  });
});
