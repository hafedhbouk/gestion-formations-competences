import { Module } from '@nestjs/common';
import { FormationsModule } from '../formations/formations.module.js';
import { DepotSessionsPrisma } from './depot-sessions-prisma.js';
import { DEPOT_SESSIONS } from './depot-sessions.js';
import { SessionsController } from './sessions.controller.js';
import { SessionsService } from './sessions.service.js';

@Module({
  imports: [FormationsModule],
  controllers: [SessionsController],
  providers: [
    SessionsService,
    { provide: DEPOT_SESSIONS, useClass: DepotSessionsPrisma },
  ],
})
export class SessionsModule {}
