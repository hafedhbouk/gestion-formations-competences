import { Module } from '@nestjs/common';
import { HORLOGE, horlogeSysteme } from '../commun/horloge.js';
import { CompetencesController } from './competences.controller.js';
import { CompetencesService } from './competences.service.js';

@Module({
  controllers: [CompetencesController],
  providers: [
    CompetencesService,
    { provide: HORLOGE, useValue: horlogeSysteme },
  ],
})
export class CompetencesModule {}
