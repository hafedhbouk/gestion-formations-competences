import {
  type Remplissage,
  schemaRemplissage,
} from '@centre/contrats/statistiques';
import { Controller, Get, Inject } from '@nestjs/common';
import { ApiOperation } from '@nestjs/swagger';
import { Reservee } from '../acces/decorateurs.js';
import { HORLOGE, type Horloge } from '../commun/horloge.js';
import { ReponseListe } from '../commun/reponse.js';
import type { ClientBase } from '../prisma/client.js';
import { BASE } from '../prisma/prisma.module.js';
import { lireRemplissage } from './remplissage.js';

@Controller('statistiques')
export class StatistiquesController {
  constructor(
    @Inject(BASE) private readonly base: ClientBase,
    @Inject(HORLOGE) private readonly jour: Horloge,
  ) {}

  @Get('remplissage')
  @Reservee('responsable')
  @ApiOperation({ summary: 'Voir le remplissage des sessions à venir' })
  @ReponseListe(
    'Les sessions, de la plus remplie à la moins',
    schemaRemplissage,
  )
  async remplissage(): Promise<Remplissage[]> {
    return lireRemplissage(this.base, this.jour());
  }
}
