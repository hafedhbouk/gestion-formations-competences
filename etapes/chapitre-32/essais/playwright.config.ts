import { defineConfig } from '@playwright/test';

const BASE =
  process.env['BASE_PARCOURS'] ??
  'postgres://postgres@localhost:5432/centre_parcours';

// Avec ADRESSE, les essais visent une application déjà démarrée.
const ADRESSE = process.env['ADRESSE'];

export default defineConfig({
  testDir: '.',
  fullyParallel: true,
  forbidOnly: !!process.env['CI'],
  use: {
    baseURL: ADRESSE ?? 'http://localhost:5174',
    channel: 'chrome',
    locale: 'fr-FR',
    trace: 'retain-on-failure',
  },
  webServer: ADRESSE
    ? []
    : [
        {
          command:
            'npx prisma db migrate --quiet && npm run semer -- --vider && npm run start:prod',
          cwd: '../api',
          url: 'http://localhost:4013/api/formations',
          env: {
            PORT: '4013',
            DATABASE_URL: BASE,
            JETON_SECRET: 'secret-reserve-aux-essais-0123456789',
            // Dix essais à la fois viennent tous de la même adresse.
            REQUETES_PAR_MINUTE: '10000',
            CONNEXIONS_PAR_MINUTE: '1000',
          },
        },
        {
          command:
            'npm run build && npm run preview -- --port 5174 --strictPort',
          cwd: '../interface',
          url: 'http://localhost:5174',
        },
      ],
});
