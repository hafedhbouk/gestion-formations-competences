import { defineConfig } from 'vitest/config';

export default defineConfig({
  resolve: { tsconfigPaths: true },
  test: {
    globals: true,
    root: './',
    include: ['**/*.e2e-spec.ts'],
    // Ces essais n'ouvrent pas la base : l'adresse est fictive.
    env: {
      DATABASE_URL: 'postgres://base.example/centre',
      JETON_SECRET: 'secret-reserve-aux-essais-0123456789',
    },
  },
});
