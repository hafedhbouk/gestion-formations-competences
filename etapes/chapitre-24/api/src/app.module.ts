import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { CommunModule } from './commun/commun.module.js';
import { schemaEnvironnement } from './configuration/environnement.js';
import { FormationsModule } from './formations/formations.module.js';
import { InscriptionsModule } from './inscriptions/inscriptions.module.js';
import { PrismaModule } from './prisma/prisma.module.js';
import { SessionsModule } from './sessions/sessions.module.js';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      validationSchema: schemaEnvironnement,
    }),
    CommunModule,
    PrismaModule,
    FormationsModule,
    SessionsModule,
    InscriptionsModule,
  ],
})
export class AppModule {}
