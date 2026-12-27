import { ConfigService } from '@nestjs/config';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';
import type { Environnement } from './configuration/environnement.js';
import { publierDocumentation } from './documentation.js';
import { securiser } from './securite.js';

async function demarrer() {
  const app = await NestFactory.create(AppModule);
  securiser(app);
  app.setGlobalPrefix('api');
  app.enableShutdownHooks();
  publierDocumentation(app);

  const config = app.get<ConfigService<Environnement, true>>(ConfigService);
  await app.listen(config.get('PORT', { infer: true }));
}
await demarrer();
