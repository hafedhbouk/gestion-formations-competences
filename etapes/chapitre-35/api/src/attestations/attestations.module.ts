import { Module } from '@nestjs/common';
import { HORLOGE, horlogeSysteme } from '../commun/horloge.js';
import { AttestationsController } from './attestations.controller.js';
import { AttestationsService } from './attestations.service.js';

@Module({
  controllers: [AttestationsController],
  providers: [
    AttestationsService,
    { provide: HORLOGE, useValue: horlogeSysteme },
  ],
})
export class AttestationsModule {}
