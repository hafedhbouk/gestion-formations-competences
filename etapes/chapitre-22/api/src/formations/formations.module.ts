import { Module } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import type { Environnement } from '../configuration/environnement.js';
import { DepotFormationsMemoire } from './depot-formations-memoire.js';
import { DEPOT_FORMATIONS } from './depot-formations.js';
import { FORMATIONS_DEMONSTRATION } from './formations-demonstration.js';
import { FormationsController } from './formations.controller.js';
import { FormationsService } from './formations.service.js';

@Module({
  controllers: [FormationsController],
  providers: [
    FormationsService,
    {
      provide: DEPOT_FORMATIONS,
      inject: [ConfigService],
      useFactory: (config: ConfigService<Environnement, true>) =>
        new DepotFormationsMemoire(
          config.get('DONNEES_DEMONSTRATION', { infer: true })
            ? FORMATIONS_DEMONSTRATION
            : [],
        ),
    },
  ],
  exports: [FormationsService],
})
export class FormationsModule {}
