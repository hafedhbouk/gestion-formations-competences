import { defineConfig } from 'vitest/config';

// Une seule copie de chaque bibliothèque pour ce dossier et l'interface.
export default defineConfig({
  oxc: { jsx: { runtime: 'automatic' } },
  resolve: {
    dedupe: [
      'react',
      'react-dom',
      'react-router',
      '@tanstack/react-query',
      '@testing-library/react',
    ],
  },
  test: {
    environment: 'jsdom',
    env: { VITE_API: 'http://localhost/api' },
    setupFiles: ['src/preparation.ts'],
    server: {
      deps: { inline: [/react-router/, /@tanstack/, /@testing-library/] },
    },
  },
});
