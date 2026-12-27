import { defineConfig } from 'vitest/config';
import { ADRESSE } from './test/base/adresse.js';

export default defineConfig({
  resolve: { tsconfigPaths: true },
  test: {
    globals: true,
    root: './',
    include: ['test/base/**/*.base-spec.ts', 'corriges/**/*.base-spec.ts'],
    env: { DATABASE_URL: ADRESSE },
    globalSetup: './test/base/migrer.ts',
    // Une seule base sert à tous les fichiers : ils passent l'un après l'autre.
    fileParallelism: false,
  },
});
