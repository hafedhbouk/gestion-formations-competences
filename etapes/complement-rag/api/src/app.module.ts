import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AccesModule } from './acces/acces.module.js';
import { AttestationsModule } from './attestations/attestations.module.js';
import { CompetencesModule } from './competences/competences.module.js';
import { CommunModule } from './commun/commun.module.js';
import { schemaEnvironnement } from './configuration/environnement.js';
import { DocumentsModule } from './documents/documents.module.js';
import { FormationsModule } from './formations/formations.module.js';
import { InscriptionsModule } from './inscriptions/inscriptions.module.js';
import { PrismaModule } from './prisma/prisma.module.js';
import { SanteModule } from './sante/sante.module.js';
import { SessionsModule } from './sessions/sessions.module.js';
import { StatistiquesModule } from './statistiques/statistiques.module.js';
import { ViseesModule } from './visees/visees.module.js';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      validationSchema: schemaEnvironnement,
    }),
    CommunModule,
    PrismaModule,
    AccesModule,
    SanteModule,
    FormationsModule,
    SessionsModule,
    InscriptionsModule,
    CompetencesModule,
    AttestationsModule,
    StatistiquesModule,
    ViseesModule,
    DocumentsModule,
  ],
})
export class AppModule {}
