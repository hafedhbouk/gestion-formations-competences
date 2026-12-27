import type { INestApplication } from '@nestjs/common';
import type { NestExpressApplication } from '@nestjs/platform-express';
import { Test } from '@nestjs/testing';
import type { App } from 'supertest/types.js';
import { AppModule } from '../src/app.module.js';
import {
  DEPOT_FORMATIONS,
  type DepotFormations,
} from '../src/formations/depot-formations.js';
import {
  DEPOT_SESSIONS,
  type DepotSessions,
} from '../src/sessions/depot-sessions.js';
import { DepotSessionsMemoire } from '../src/sessions/depot-sessions-memoire.js';
import { securiser } from '../src/securite.js';

export async function creerApplication(
  formations: DepotFormations,
  sessions: DepotSessions = new DepotSessionsMemoire(),
): Promise<INestApplication<App>> {
  const module = await Test.createTestingModule({ imports: [AppModule] })
    .overrideProvider(DEPOT_FORMATIONS)
    .useValue(formations)
    .overrideProvider(DEPOT_SESSIONS)
    .useValue(sessions)
    .compile();
  const app = module.createNestApplication<NestExpressApplication>({
    logger: false,
  });
  securiser(app);
  await app.init();
  return app;
}
