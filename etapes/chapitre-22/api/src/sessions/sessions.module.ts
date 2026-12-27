import { Module } from '@nestjs/common';
import { FormationsModule } from '../formations/formations.module.js';
import { SessionsService } from './sessions.service.js';

@Module({
  imports: [FormationsModule],
  providers: [SessionsService],
})
export class SessionsModule {}
