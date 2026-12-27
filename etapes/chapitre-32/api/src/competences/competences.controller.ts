import {
  type CompetenceAcquise,
  schemaCompetenceAcquise,
  schemaSuiviSession,
  type SuiviSession,
} from '@centre/contrats/competence';
import {
  schemaSessionSituee,
  type SessionSituee,
} from '@centre/contrats/session';
import { Controller, Delete, Get, HttpCode, Param, Put } from '@nestjs/common';
import { ApiOperation, ApiResponse } from '@nestjs/swagger';
import {
  Personne,
  type PersonneConnectee,
  Reservee,
} from '../acces/decorateurs.js';
import { Reponse, ReponseErreur, ReponseListe } from '../commun/reponse.js';
import {
  CompetencesService,
  type DemandeValidation,
} from './competences.service.js';

const VALIDATION =
  'sessions/:sessionId/competences/:competenceId/apprenants/:apprenantId';

@Controller()
export class CompetencesController {
  constructor(private readonly competences: CompetencesService) {}

  @Get('utilisateurs/moi/competences')
  @Reservee('apprenant')
  @ApiOperation({ summary: 'Lister ses compétences' })
  @ReponseListe('Les compétences validées', schemaCompetenceAcquise)
  listerMiennes(
    @Personne() personne: PersonneConnectee,
  ): Promise<CompetenceAcquise[]> {
    return this.competences.listerMiennes(personne.id);
  }

  @Get('utilisateurs/moi/sessions')
  @Reservee('formateur')
  @ApiOperation({ summary: "Lister les sessions que l'on anime" })
  @ReponseListe('Ses sessions, par date', schemaSessionSituee)
  listerSessions(
    @Personne() personne: PersonneConnectee,
  ): Promise<SessionSituee[]> {
    return this.competences.listerSessions(personne.id);
  }

  @Get('sessions/:sessionId/competences')
  @Reservee('formateur')
  @ApiOperation({ summary: "Suivre les compétences d'une session" })
  @Reponse(200, 'Les inscrits et leurs compétences', schemaSuiviSession)
  @ReponseErreur(404, 'Session inconnue')
  suivre(
    @Param('sessionId') sessionId: string,
    @Personne() personne: PersonneConnectee,
  ): Promise<SuiviSession> {
    return this.competences.suivre(sessionId, personne.id);
  }

  @Put(VALIDATION)
  @HttpCode(204)
  @Reservee('formateur')
  @ApiOperation({ summary: 'Valider une compétence' })
  @ApiResponse({ status: 204, description: 'La compétence est acquise' })
  @ReponseErreur(404, 'Session ou inscription inconnue')
  @ReponseErreur(409, 'Session non terminée, compétence non visée')
  valider(
    @Param() demande: DemandeValidation,
    @Personne() personne: PersonneConnectee,
  ): Promise<void> {
    return this.competences.valider(demande, personne.id);
  }

  @Delete(VALIDATION)
  @HttpCode(204)
  @Reservee('formateur')
  @ApiOperation({ summary: 'Retirer une validation' })
  @ApiResponse({ status: 204, description: 'La validation est retirée' })
  @ReponseErreur(404, 'Session inconnue')
  retirer(
    @Param() demande: DemandeValidation,
    @Personne() personne: PersonneConnectee,
  ): Promise<void> {
    return this.competences.retirer(demande, personne.id);
  }
}
