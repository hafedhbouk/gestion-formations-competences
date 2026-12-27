import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { CommunModule } from './commun/commun.module.js';
import { schemaEnvironnement } from './configuration/environnement.js';
import { FormationsModule } from './formations/formations.module.js';
import { SessionsModule } from './sessions/sessions.module.js';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      validationSchema: schemaEnvironnement,
    }),
    CommunModule,
    FormationsModule,
    SessionsModule,
  ],
})
export class AppModule {}
