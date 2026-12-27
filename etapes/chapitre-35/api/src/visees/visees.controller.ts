import {
  type Competence,
  schemaCompetence,
  schemaVisees,
  type Visees,
} from '@centre/contrats/competence';
import { ecrireBloc } from '@centre/contrats/flux';
import { Body, Controller, Get, Param, Post, Put, Res } from '@nestjs/common';
import { ApiOperation, ApiProduces, ApiResponse } from '@nestjs/swagger';
import type { Response } from 'express';
import { Publique, Reservee } from '../acces/decorateurs.js';
import { LimiterPropositions } from '../acces/limites.js';
import { ReponseErreur, ReponseListe } from '../commun/reponse.js';
import { FormationsService } from '../formations/formations.service.js';
import { PropositionService } from './proposition.service.js';
import { ViseesService } from './visees.service.js';

@Controller('formations/:formationId/competences')
export class ViseesController {
  constructor(
    private readonly formations: FormationsService,
    private readonly visees: ViseesService,
    private readonly propositions: PropositionService,
  ) {}

  @Get()
  @Publique()
  @ApiOperation({ summary: 'Lister les compétences visées' })
  @ReponseListe('Les compétences, par libellé', schemaCompetence)
  @ReponseErreur(404, 'Formation inconnue')
  async lister(
    @Param('formationId') formationId: string,
  ): Promise<Competence[]> {
    await this.formations.trouver(formationId);
    return this.visees.lister(formationId);
  }

  @Put()
  @Reservee('responsable')
  @ApiOperation({ summary: 'Remplacer les compétences visées' })
  @ReponseListe('La liste enregistrée', schemaCompetence)
  @ReponseErreur(400, 'Données invalides')
  @ReponseErreur(404, 'Formation inconnue')
  remplacer(
    @Param('formationId') formationId: string,
    @Body({ schema: schemaVisees }) { libelles }: Visees,
  ): Promise<Competence[]> {
    return this.visees.remplacer(formationId, libelles);
  }

  @Post('proposition')
  @Reservee('responsable')
  @LimiterPropositions()
  @ApiOperation({ summary: 'Proposer des compétences, sans rien enregistrer' })
  @ApiProduces('text/event-stream')
  @ApiResponse({ status: 200, description: 'Un flux d’événements' })
  @ReponseErreur(404, 'Formation inconnue')
  @ReponseErreur(429, 'Trop de demandes')
  async proposer(
    @Param('formationId') formationId: string,
    @Res() reponse: Response,
  ): Promise<void> {
    // Un refus doit partir avant le premier événement : ensuite, 200 est dit.
    const formation = await this.formations.trouver(formationId);
    const catalogue = await this.visees.listerCatalogue();
    const liste = await this.visees.lister(formationId);
    const visees = liste.map(({ libelle }) => libelle);

    const abandon = new AbortController();
    reponse.on('close', () => abandon.abort());
    reponse.status(200).set({
      'Content-Type': 'text/event-stream; charset=utf-8',
      'Cache-Control': 'no-store',
    });
    reponse.flushHeaders();

    const { signal } = abandon;
    const contexte = { formation, catalogue, visees };
    const suite = this.propositions.proposer(contexte, signal);
    for await (const { nom, donnees } of suite) {
      reponse.write(ecrireBloc(nom, donnees));
    }
    reponse.end();
  }
}
