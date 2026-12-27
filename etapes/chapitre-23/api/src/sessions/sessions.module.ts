import { Module } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import type { Environnement } from '../configuration/environnement.js';
import { FormationsModule } from '../formations/formations.module.js';
import { DepotSessionsMemoire } from './depot-sessions-memoire.js';
import { DEPOT_SESSIONS } from './depot-sessions.js';
import { SESSIONS_DEMONSTRATION } from './sessions-demonstration.js';
import { SessionsController } from './sessions.controller.js';
import { SessionsService } from './sessions.service.js';

@Module({
  imports: [FormationsModule],
  controllers: [SessionsController],
  providers: [
    SessionsService,
    {
      provide: DEPOT_SESSIONS,
      inject: [ConfigService],
      useFactory: (config: ConfigService<Environnement, true>) =>
        new DepotSessionsMemoire(
          config.get('DONNEES_DEMONSTRATION', { infer: true })
            ? SESSIONS_DEMONSTRATION
            : [],
        ),
    },
  ],
})
export class SessionsModule {}
