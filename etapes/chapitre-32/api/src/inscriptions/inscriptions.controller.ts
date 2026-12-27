import { Body, Controller, Get, Param, Patch, Post } from '@nestjs/common';
import { ApiOperation } from '@nestjs/swagger';
import {
  Personne,
  type PersonneConnectee,
  Reservee,
} from '../acces/decorateurs.js';
import { Reponse, ReponseErreur, ReponseListe } from '../commun/reponse.js';
import {
  type Inscription,
  type Inscrit,
  type MonInscription,
  schemaAnnulation,
  schemaInscription,
  schemaInscrit,
  schemaMonInscription,
} from '@centre/contrats/inscription';
import { InscriptionsService } from './inscriptions.service.js';

@Controller()
export class InscriptionsController {
  constructor(private readonly inscriptions: InscriptionsService) {}

  @Post('sessions/:sessionId/inscriptions')
  @Reservee('apprenant')
  @ApiOperation({ summary: "S'inscrire à une session" })
  @Reponse(201, "L'inscription enregistrée", schemaInscription)
  @ReponseErreur(404, 'Session inconnue')
  @ReponseErreur(409, 'Session complète ou commencée, déjà inscrit')
  inscrire(
    @Param('sessionId') sessionId: string,
    @Personne() personne: PersonneConnectee,
  ): Promise<Inscription> {
    return this.inscriptions.inscrire(sessionId, personne.id);
  }

  @Post('sessions/:sessionId/attente')
  @Reservee('apprenant')
  @ApiOperation({ summary: "Rejoindre la liste d'attente" })
  @Reponse(201, "L'inscription en attente", schemaInscription)
  @ReponseErreur(404, 'Session inconnue')
  @ReponseErreur(409, 'Places disponibles, session commencée, déjà connu')
  attendre(
    @Param('sessionId') sessionId: string,
    @Personne() personne: PersonneConnectee,
  ): Promise<Inscription> {
    return this.inscriptions.rejoindreAttente(sessionId, personne.id);
  }

  @Get('sessions/:sessionId/inscriptions')
  @Reservee('formateur', 'responsable')
  @ApiOperation({ summary: 'Voir les inscrits' })
  @ReponseListe('Les inscriptions actives', schemaInscrit)
  @ReponseErreur(404, 'Session inconnue')
  lister(
    @Param('sessionId') sessionId: string,
    @Personne() personne: PersonneConnectee,
  ): Promise<Inscrit[]> {
    return this.inscriptions.listerInscrits(sessionId, personne);
  }

  @Get('utilisateurs/moi/inscriptions')
  @Reservee('apprenant')
  @ApiOperation({ summary: 'Lister ses inscriptions' })
  @ReponseListe('Ses inscriptions, par date', schemaMonInscription)
  listerMiennes(
    @Personne() personne: PersonneConnectee,
  ): Promise<MonInscription[]> {
    return this.inscriptions.listerMiennes(personne.id);
  }

  @Patch('inscriptions/:id')
  @Reservee('apprenant')
  @ApiOperation({ summary: 'Annuler son inscription ou quitter la liste' })
  @Reponse(200, "L'inscription annulée", schemaInscription)
  @ReponseErreur(400, 'Statut invalide')
  @ReponseErreur(404, 'Inscription inconnue')
  @ReponseErreur(409, 'Session commencée')
  annuler(
    @Param('id') id: string,
    @Body({ schema: schemaAnnulation }) _demande: { statut: 'annulee' },
    @Personne() personne: PersonneConnectee,
  ): Promise<Inscription> {
    return this.inscriptions.annuler(id, personne.id);
  }
}
