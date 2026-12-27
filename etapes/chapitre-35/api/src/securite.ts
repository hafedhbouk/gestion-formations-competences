import { ConfigService } from '@nestjs/config';
import type { NestExpressApplication } from '@nestjs/platform-express';
import cookieParser from 'cookie-parser';
import type { Environnement } from './configuration/environnement.js';

// Appelée avant init() et listen(), dans l'API comme dans les tests.
export function securiser(app: NestExpressApplication): void {
  const config = app.get<ConfigService<Environnement, true>>(ConfigService);
  // Nombre de serveurs intermédiaires qui annoncent l'adresse du visiteur.
  app.set('trust proxy', config.get('RELAIS', { infer: true }));
  app.useSecurityHeaders();
  app.enableCsrfProtection();
  app.use(cookieParser());
}
