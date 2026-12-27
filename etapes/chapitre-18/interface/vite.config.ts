import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    // /api, et les variantes /lente/api, /panne/api et /invalide/api.
    proxy: { '^(/(lente|panne|invalide))?/api/': 'http://localhost:4013' },
  },
});
