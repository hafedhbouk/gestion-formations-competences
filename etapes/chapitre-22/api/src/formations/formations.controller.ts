import {
  Body,
  Controller,
  Get,
  NotFoundException,
  Param,
  Post,
  Query,
} from '@nestjs/common';
import type { Domaine, Formation, NouvelleFormation } from './formation.js';
import { FormationsService } from './formations.service.js';

@Controller('formations')
export class FormationsController {
  constructor(private readonly formations: FormationsService) {}

  @Get()
  lister(@Query('domaine') domaine?: Domaine): Promise<Formation[]> {
    return this.formations.lister(domaine);
  }

  @Get(':id')
  async trouver(@Param('id') id: string): Promise<Formation> {
    const formation = await this.formations.trouver(id);
    if (!formation) {
      throw new NotFoundException(
        `Aucune formation ne porte l'identifiant ${id}`,
      );
    }
    return formation;
  }

  @Post()
  creer(@Body() nouvelle: NouvelleFormation): Promise<Formation> {
    return this.formations.creer(nouvelle);
  }
}
