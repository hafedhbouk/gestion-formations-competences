import { Module } from '@nestjs/common';
import { HORLOGE, horlogeSysteme } from '../commun/horloge.js';
import { InscriptionsController } from './inscriptions.controller.js';
import { InscriptionsService } from './inscriptions.service.js';

@Module({
  controllers: [InscriptionsController],
  providers: [
    InscriptionsService,
    { provide: HORLOGE, useValue: horlogeSysteme },
  ],
})
export class InscriptionsModule {}
