import { defineConfig } from 'vitest/config';
import commune from '../../vitest.config.base.js';

// À part de la suite : la réponse de l'assistant doit échouer.
export default defineConfig({
  ...commune,
  test: { ...commune.test, include: ['demos/chapitre-26/*.base-spec.ts'] },
});
