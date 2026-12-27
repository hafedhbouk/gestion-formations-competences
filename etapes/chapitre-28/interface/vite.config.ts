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
    // L'API NestJS, avec PORT=4013 dans api/.env.
    proxy: { '/api/': 'http://localhost:4013' },
  },
});
