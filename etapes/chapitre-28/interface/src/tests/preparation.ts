import { cleanup } from '@testing-library/react';
import { afterAll, afterEach, beforeAll, vi } from 'vitest';
import { changerAcces } from '../api/acces.ts';
import { serveur } from './serveur.ts';

// jsdom ne sait pas faire défiler une page.
vi.stubGlobal('scrollTo', vi.fn());

// jsdom n'a pas de verrous : un seul onglet, chacun passe aussitôt.
Object.defineProperty(navigator, 'locks', {
  value: { request: (_nom: string, agir: () => unknown) => agir() },
});

beforeAll(() => serveur.listen({ onUnhandledFrame: 'error' }));

afterEach(() => {
  cleanup();
  serveur.resetHandlers();
  localStorage.clear();
  changerAcces(null);
});

afterAll(() => serveur.close());
