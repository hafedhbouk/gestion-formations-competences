import {
  type Attestation,
  schemaAttestation,
} from '@centre/contrats/attestation';
import { Controller, Get, Header, Param, Post } from '@nestjs/common';
import { ApiOperation } from '@nestjs/swagger';
import {
  Personne,
  type PersonneConnectee,
  Publique,
  Reservee,
} from '../acces/decorateurs.js';
import { Reponse, ReponseErreur } from '../commun/reponse.js';
import { AttestationsService } from './attestations.service.js';

@Controller()
export class AttestationsController {
  constructor(private readonly attestations: AttestationsService) {}

  @Post('sessions/:sessionId/attestations')
  @Reservee('apprenant')
  @ApiOperation({ summary: 'Obtenir son attestation' })
  @Reponse(201, "L'attestation, la même si rien n'a changé", schemaAttestation)
  @ReponseErreur(409, 'Aucune compétence validée')
  obtenir(
    @Param('sessionId') sessionId: string,
    @Personne() personne: PersonneConnectee,
  ): Promise<Attestation> {
    return this.attestations.obtenir(sessionId, personne.id);
  }

  @Get('attestations/:code')
  @Publique()
  // Un retrait doit se voir dès la vérification suivante.
  @Header('Cache-Control', 'no-store')
  @ApiOperation({ summary: 'Vérifier une attestation' })
  @Reponse(200, "Le contenu de l'attestation", schemaAttestation)
  @ReponseErreur(404, 'Attestation inconnue')
  verifier(@Param('code') code: string): Promise<Attestation> {
    return this.attestations.verifier(code);
  }
}
