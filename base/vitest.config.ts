import { defineConfig } from 'vitest/config';

// Les fichiers de test partagent une base : ils s'exécutent l'un après l'autre.
export default defineConfig({ test: { fileParallelism: false } });
