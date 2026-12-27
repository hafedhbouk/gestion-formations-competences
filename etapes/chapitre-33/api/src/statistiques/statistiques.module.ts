import { Module } from '@nestjs/common';
import { HORLOGE, horlogeSysteme } from '../commun/horloge.js';
import { StatistiquesController } from './statistiques.controller.js';

@Module({
  controllers: [StatistiquesController],
  providers: [{ provide: HORLOGE, useValue: horlogeSysteme }],
})
export class StatistiquesModule {}
