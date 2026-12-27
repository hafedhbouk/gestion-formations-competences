import {
  type Document,
  type Question,
  type ReponseDocuments,
  schemaDocument,
  schemaQuestion,
  schemaReponseDocuments,
} from '@centre/contrats/document';
import {
  Body,
  Controller,
  Get,
  HttpCode,
  Param,
  Post,
  Res,
} from '@nestjs/common';
import { ApiOperation } from '@nestjs/swagger';
import type { Response } from 'express';
import {
  Personne,
  type PersonneConnectee,
  Reservee,
} from '../acces/decorateurs.js';
import { LimiterQuestions } from '../acces/limites.js';
import { Reponse, ReponseErreur } from '../commun/reponse.js';
import { PassagesService } from './passages.service.js';
import { ReponseService } from './reponse.service.js';

@Controller('documents')
export class DocumentsController {
  constructor(
    private readonly passages: PassagesService,
    private readonly reponses: ReponseService,
  ) {}

  @Post('questions')
  @HttpCode(200)
  @Reservee()
  @LimiterQuestions()
  @ApiOperation({ summary: 'Poser une question aux documents du centre' })
  @Reponse(200, 'Une réponse et ses sources', schemaReponseDocuments)
  @ReponseErreur(400, 'Données invalides')
  @ReponseErreur(429, 'Trop de demandes')
  @ReponseErreur(503, 'Recherche indisponible')
  questionner(
    @Body({ schema: schemaQuestion }) { question }: Question,
    @Personne() { role }: PersonneConnectee,
    @Res({ passthrough: true }) reponse: Response,
  ): Promise<ReponseDocuments> {
    const abandon = new AbortController();
    reponse.on('close', () => abandon.abort());
    return this.reponses.repondre(question, role, abandon.signal);
  }

  @Get(':id')
  @Reservee()
  @ApiOperation({ summary: 'Lire un document' })
  @Reponse(200, 'Le document et ses rubriques', schemaDocument)
  @ReponseErreur(404, 'Document inconnu')
  lire(
    @Param('id') id: string,
    @Personne() { role }: PersonneConnectee,
  ): Promise<Document> {
    return this.passages.lire(id, role);
  }
}
