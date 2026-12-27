import { cleanup } from '@testing-library/react';
import { afterAll, afterEach, beforeAll, vi } from 'vitest';
import { serveur } from './serveur.ts';

// jsdom ne sait pas faire défiler une page.
vi.stubGlobal('scrollTo', vi.fn());

beforeAll(() => serveur.listen({ onUnhandledFrame: 'error' }));

afterEach(() => {
  cleanup();
  serveur.resetHandlers();
  localStorage.clear();
});

afterAll(() => serveur.close());
