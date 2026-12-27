import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    include: ['src/**/*.test.ts'],
    coverage: {
      include: ['src/inscriptions/*.ts', 'src/page/*.ts'],
    },
  },
});
