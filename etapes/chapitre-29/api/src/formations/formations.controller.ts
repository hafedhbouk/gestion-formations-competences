import { Body, Controller, Get, Param, Post, Query, Res } from '@nestjs/common';
import { ApiOperation } from '@nestjs/swagger';
import type { Response } from 'express';
import { Publique, Reservee } from '../acces/decorateurs.js';
import { Reponse, ReponseErreur, ReponseListe } from '../commun/reponse.js';
import {
  type Filtres,
  type Formation,
  type NouvelleFormation,
  schemaFiltres,
  schemaFormation,
  schemaNouvelleFormation,
} from '@centre/contrats/formation';
import { FormationsService } from './formations.service.js';

@Controller('formations')
export class FormationsController {
  constructor(private readonly formations: FormationsService) {}

  @Get()
  @Publique()
  @ApiOperation({ summary: 'Lister les formations' })
  @ReponseListe('Les formations du catalogue', schemaFormation)
  @ReponseErreur(400, 'Filtre invalide')
  lister(
    @Query({ schema: schemaFiltres }) filtres: Filtres,
  ): Promise<Formation[]> {
    return this.formations.lister(filtres);
  }

  @Get(':id')
  @Publique()
  @ApiOperation({ summary: 'Lire une formation' })
  @Reponse(200, 'La formation demandée', schemaFormation)
  @ReponseErreur(404, 'Formation inconnue')
  trouver(@Param('id') id: string): Promise<Formation> {
    return this.formations.trouver(id);
  }

  @Post()
  @Reservee('responsable')
  @ApiOperation({ summary: 'Créer une formation' })
  @Reponse(201, 'La formation créée', schemaFormation)
  @ReponseErreur(400, 'Données invalides')
  @ReponseErreur(409, 'Titre déjà utilisé')
  async creer(
    @Body({ schema: schemaNouvelleFormation }) nouvelle: NouvelleFormation,
    @Res({ passthrough: true }) reponse: Response,
  ): Promise<Formation> {
    const formation = await this.formations.creer(nouvelle);
    reponse.location(`/api/formations/${formation.id}`);
    return formation;
  }
}
