import type { INestApplication } from '@nestjs/common';
import cookieParser from 'cookie-parser';

// Appelée avant init() et listen(), dans l'API comme dans les tests.
export function securiser(app: INestApplication): void {
  app.useSecurityHeaders();
  app.enableCsrfProtection();
  app.use(cookieParser());
}
