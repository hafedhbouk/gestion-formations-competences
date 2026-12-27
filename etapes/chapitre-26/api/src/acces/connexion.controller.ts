import {
  Body,
  Controller,
  Delete,
  HttpCode,
  Ip,
  Logger,
  Post,
  Req,
  Res,
} from '@nestjs/common';
import { ApiOperation } from '@nestjs/swagger';
import { Throttle } from '@nestjs/throttler';
import type { CookieOptions, Request, Response } from 'express';
import { z } from 'zod';
import { Reponse, ReponseErreur } from '../commun/reponse.js';
import {
  type Compte,
  type Identifiants,
  schemaCompte,
  schemaConnexion,
} from '../comptes/compte.js';
import { ComptesService } from '../comptes/comptes.service.js';
import { Publique } from './decorateurs.js';
import { DUREE_RENOUVELLEMENT, JetonsService } from './jetons.service.js';

const schemaAcces = z.object({ jeton: z.string(), compte: schemaCompte });
type Acces = z.infer<typeof schemaAcces>;

const COOKIE = 'renouvellement';
const REGLAGES: CookieOptions = {
  httpOnly: true,
  secure: true,
  sameSite: 'strict',
  path: '/api/connexion',
  maxAge: DUREE_RENOUVELLEMENT,
};

const lireCookie = (requete: Request) =>
  z.string().catch('').parse(requete.cookies[COOKIE]);

@Controller('connexion')
@Publique()
export class ConnexionController {
  private readonly journal = new Logger('Sécurité');

  constructor(
    private readonly comptes: ComptesService,
    private readonly jetons: JetonsService,
  ) {}

  @Post()
  @Throttle({ default: { limit: 5, ttl: 60_000 } })
  @ApiOperation({ summary: 'Se connecter' })
  @Reponse(201, "Un jeton d'accès de dix minutes", schemaAcces)
  @ReponseErreur(401, 'Identifiants incorrects')
  @ReponseErreur(429, 'Trop de tentatives')
  async connecter(
    @Body({ schema: schemaConnexion }) identifiants: Identifiants,
    @Ip() adresse: string,
    @Res({ passthrough: true }) reponse: Response,
  ): Promise<Acces> {
    const compte = await this.comptes
      .identifier(identifiants)
      .catch((erreur: unknown) => {
        this.journal.warn(`connexion refusée depuis ${adresse}`);
        throw erreur;
      });
    return this.remettre(reponse, await this.jetons.ouvrir(compte.id), compte);
  }

  @Post('renouvellement')
  @ApiOperation({ summary: "Obtenir un nouveau jeton d'accès" })
  @Reponse(201, "Un jeton d'accès de dix minutes", schemaAcces)
  @ReponseErreur(401, 'Renouvellement refusé')
  async renouveler(
    @Req() requete: Request,
    @Res({ passthrough: true }) reponse: Response,
  ): Promise<Acces> {
    const suite = await this.jetons.renouveler(lireCookie(requete));
    return this.remettre(reponse, suite.valeur, suite.compte);
  }

  @Delete()
  @HttpCode(204)
  @ApiOperation({ summary: 'Se déconnecter' })
  async deconnecter(
    @Req() requete: Request,
    @Res({ passthrough: true }) reponse: Response,
  ): Promise<void> {
    await this.jetons.fermer(lireCookie(requete));
    reponse.clearCookie(COOKIE, REGLAGES);
  }

  private async remettre(
    reponse: Response,
    valeur: string,
    compte: Compte,
  ): Promise<Acces> {
    reponse.cookie(COOKIE, valeur, REGLAGES);
    return { jeton: await this.jetons.signer(compte), compte };
  }
}
