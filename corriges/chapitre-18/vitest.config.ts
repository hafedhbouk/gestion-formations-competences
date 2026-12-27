import { defineConfig } from 'vitest/config';

// Une seule copie de React pour ce dossier et pour l'interface.
export default defineConfig({
  oxc: { jsx: { runtime: 'automatic' } },
  resolve: {
    dedupe: ['react', 'react-dom', 'react-router', '@tanstack/react-query'],
  },
  test: { server: { deps: { inline: [/react-router/, /@tanstack/] } } },
});
