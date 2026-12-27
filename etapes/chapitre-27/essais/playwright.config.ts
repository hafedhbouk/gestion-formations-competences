import { defineConfig } from '@playwright/test';

const BASE =
  process.env['BASE_PARCOURS'] ??
  'postgres://postgres@localhost:5432/centre_parcours';

export default defineConfig({
  testDir: '.',
  forbidOnly: !!process.env['CI'],
  use: {
    baseURL: 'http://localhost:5174',
    channel: 'chrome',
    locale: 'fr-FR',
    trace: 'retain-on-failure',
  },
  webServer: [
    {
      command:
        'npx prisma db migrate --quiet && npm run semer && npm run start:prod',
      cwd: '../api',
      url: 'http://localhost:4013/api/formations',
      env: {
        PORT: '4013',
        DATABASE_URL: BASE,
        JETON_SECRET: 'secret-reserve-aux-essais-0123456789',
      },
    },
    {
      command: 'npm run build && npm run preview -- --port 5174 --strictPort',
      cwd: '../interface',
      url: 'http://localhost:5174',
    },
  ],
});
