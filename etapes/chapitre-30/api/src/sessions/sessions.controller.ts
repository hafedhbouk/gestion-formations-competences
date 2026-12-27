import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { ApiOperation } from '@nestjs/swagger';
import { Publique, Reservee } from '../acces/decorateurs.js';
import { Reponse, ReponseErreur, ReponseListe } from '../commun/reponse.js';
import {
  type NouvelleSession,
  schemaNouvelleSession,
  schemaSessionProposee,
  type SessionProposee,
} from '@centre/contrats/session';
import { SessionsService } from './sessions.service.js';

@Controller('formations/:formationId/sessions')
export class SessionsController {
  constructor(private readonly sessions: SessionsService) {}

  @Get()
  @Publique()
  @ApiOperation({ summary: "Lister les sessions d'une formation" })
  @ReponseListe('Les sessions, par date', schemaSessionProposee)
  @ReponseErreur(404, 'Formation inconnue')
  lister(
    @Param('formationId') formationId: string,
  ): Promise<SessionProposee[]> {
    return this.sessions.lister(formationId);
  }

  @Post()
  @Reservee('responsable')
  @ApiOperation({ summary: 'Ouvrir une session' })
  @Reponse(201, 'La session ouverte', schemaSessionProposee)
  @ReponseErreur(400, 'Données invalides')
  @ReponseErreur(404, 'Formation inconnue')
  @ReponseErreur(409, 'Formateur inconnu')
  ouvrir(
    @Param('formationId') formationId: string,
    @Body({ schema: schemaNouvelleSession }) nouvelle: NouvelleSession,
  ): Promise<SessionProposee> {
    return this.sessions.ouvrir(formationId, nouvelle);
  }
}
