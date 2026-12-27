import { Body, Controller, Param, Post } from '@nestjs/common';
import { ApiOperation } from '@nestjs/swagger';
import { Reponse, ReponseErreur } from '../commun/reponse.js';
import {
  type Demande,
  type Inscription,
  schemaDemande,
  schemaInscription,
} from './inscription.js';
import { InscriptionsService } from './inscriptions.service.js';

@Controller('sessions/:sessionId/inscriptions')
export class InscriptionsController {
  constructor(private readonly inscriptions: InscriptionsService) {}

  @Post()
  @ApiOperation({ summary: "S'inscrire à une session" })
  @Reponse(201, "L'inscription enregistrée", schemaInscription)
  @ReponseErreur(400, 'Données invalides')
  @ReponseErreur(404, 'Session inconnue')
  @ReponseErreur(409, 'Session complète ou commencée, déjà inscrit')
  @ReponseErreur(422, 'Apprenant inconnu')
  inscrire(
    @Param('sessionId') sessionId: string,
    @Body({ schema: schemaDemande }) demande: Demande,
  ): Promise<Inscription> {
    return this.inscriptions.inscrire(sessionId, demande.apprenantId);
  }
}
