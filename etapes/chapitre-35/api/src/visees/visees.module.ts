import { Module } from '@nestjs/common';
import { FormationsModule } from '../formations/formations.module.js';
import { ModeleModule } from '../modele/modele.module.js';
import { PropositionService } from './proposition.service.js';
import { ViseesController } from './visees.controller.js';
import { ViseesService } from './visees.service.js';

@Module({
  imports: [FormationsModule, ModeleModule],
  controllers: [ViseesController],
  providers: [ViseesService, PropositionService],
})
export class ViseesModule {}
