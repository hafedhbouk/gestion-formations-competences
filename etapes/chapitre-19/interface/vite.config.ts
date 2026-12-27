import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  test: {
    environment: 'jsdom',
    env: { VITE_API: 'http://localhost/api' },
    setupFiles: ['src/tests/preparation.ts'],
  },
  server: {
    // /api, et les variantes /lente/api, /panne/api et /invalide/api.
    proxy: { '^(/(lente|panne|invalide))?/api/': 'http://localhost:4013' },
  },
});
