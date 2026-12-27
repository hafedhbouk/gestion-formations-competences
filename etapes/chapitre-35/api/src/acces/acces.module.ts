import { Module } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { APP_GUARD } from '@nestjs/core';
import { JwtModule } from '@nestjs/jwt';
import { ThrottlerGuard, ThrottlerModule } from '@nestjs/throttler';
import { ComptesModule } from '../comptes/comptes.module.js';
import type { Environnement } from '../configuration/environnement.js';
import { ConnexionController } from './connexion.controller.js';
import { GardeAuthentification } from './garde-authentification.js';
import { GardeRoles } from './garde-roles.js';
import { JetonsService } from './jetons.service.js';
import { requetesParMinute } from './limites.js';

const EMETTEUR = { issuer: 'centre', audience: 'api' };

@Module({
  imports: [
    ComptesModule,
    ThrottlerModule.forRoot({
      throttlers: [{ limit: requetesParMinute, ttl: 60_000 }],
      errorMessage: 'Trop de demandes. Réessayez un peu plus tard.',
    }),
    JwtModule.registerAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService<Environnement, true>) => ({
        secret: config.get('JETON_SECRET', { infer: true }),
        signOptions: { algorithm: 'HS256', expiresIn: '10m', ...EMETTEUR },
        verifyOptions: { algorithms: ['HS256'], ...EMETTEUR },
      }),
    }),
  ],
  controllers: [ConnexionController],
  providers: [
    JetonsService,
    // Les gardes s'exécutent dans cet ordre, pour toutes les routes.
    { provide: APP_GUARD, useClass: ThrottlerGuard },
    { provide: APP_GUARD, useClass: GardeAuthentification },
    { provide: APP_GUARD, useClass: GardeRoles },
  ],
  exports: [JetonsService],
})
export class AccesModule {}
