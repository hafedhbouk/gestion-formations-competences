import react from '@vitejs/plugin-react';
import { defineConfig } from 'vitest/config';

// `react-dom/profiling` garde les mesures dans la version construite.
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: [
      { find: /^react-dom\/client$/, replacement: 'react-dom/profiling' },
    ],
    dedupe: ['react', 'react-dom', 'react-router', '@tanstack/react-query'],
  },
  test: {
    env: { VITE_API: 'http://localhost/api' },
    server: { deps: { inline: [/react-router/, /@tanstack/] } },
  },
  build: { rolldownOptions: { input: ['mesure.html', 'secret.html'] } },
});
