import { Module } from '@nestjs/common';
import { DepotFormationsPrisma } from './depot-formations-prisma.js';
import { DEPOT_FORMATIONS } from './depot-formations.js';
import { FormationsController } from './formations.controller.js';
import { FormationsService } from './formations.service.js';

@Module({
  controllers: [FormationsController],
  providers: [
    FormationsService,
    { provide: DEPOT_FORMATIONS, useClass: DepotFormationsPrisma },
  ],
  exports: [FormationsService],
})
export class FormationsModule {}
