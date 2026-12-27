import {
  Controller,
  Get,
  Inject,
  ServiceUnavailableException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { ApiOperation, ApiResponse } from '@nestjs/swagger';
import { SkipThrottle } from '@nestjs/throttler';
import { Publique } from '../acces/decorateurs.js';
import { ReponseErreur } from '../commun/reponse.js';
import type { Environnement } from '../configuration/environnement.js';
import type { ClientBase } from '../prisma/client.js';
import { BASE } from '../prisma/prisma.module.js';

const DELAI = 2_000;

@Publique()
@SkipThrottle()
@Controller('sante')
export class SanteController {
  constructor(
    @Inject(BASE) private readonly base: ClientBase,
    private readonly config: ConfigService<Environnement, true>,
  ) {}

  @Get('vivante')
  @ApiOperation({ summary: 'Savoir si le programme répond, et sa version' })
  @ApiResponse({ status: 200, description: 'Le programme répond' })
  vivante(): { version: string } {
    return { version: this.config.get('VERSION', { infer: true }) };
  }

  @Get('prete')
  @ApiOperation({ summary: 'Savoir si le service peut être rendu' })
  @ApiResponse({ status: 200, description: 'La base répond' })
  @ReponseErreur(503, 'La base ne répond pas')
  async prete(): Promise<{ base: 'disponible' }> {
    const question = this.base.raw.sql`SELECT 1`.affectedCount().build();
    try {
      await Promise.race([this.base.execute(question), echouerApres(DELAI)]);
    } catch (cause) {
      throw new ServiceUnavailableException('Base indisponible.', { cause });
    }
    return { base: 'disponible' };
  }
}

const echouerApres = (delai: number) =>
  new Promise<never>((_, rejeter) => {
    setTimeout(() => rejeter(new Error('Délai dépassé')), delai).unref();
  });
