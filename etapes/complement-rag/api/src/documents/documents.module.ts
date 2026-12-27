import { Module } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import type { Environnement } from '../configuration/environnement.js';
import { ModeleModule } from '../modele/modele.module.js';
import { DocumentsController } from './documents.controller.js';
import { PassagesService } from './passages.service.js';
import { ReponseService } from './reponse.service.js';
import {
  REGLAGES_VECTEURS,
  type ReglagesVecteurs,
  VecteursService,
} from './vecteurs.service.js';

@Module({
  imports: [ModeleModule],
  controllers: [DocumentsController],
  providers: [
    PassagesService,
    ReponseService,
    VecteursService,
    {
      provide: REGLAGES_VECTEURS,
      inject: [ConfigService],
      useFactory: (
        config: ConfigService<Environnement, true>,
      ): ReglagesVecteurs => ({
        url: config.get('VECTEURS_URL', { infer: true }),
        cle: config.get('VECTEURS_CLE', { infer: true }),
        nom: config.get('VECTEURS_NOM', { infer: true }),
        delaiMs: config.get('VECTEURS_DELAI_MS', { infer: true }),
        distanceMax: config.get('VECTEURS_DISTANCE_MAX', { infer: true }),
      }),
    },
  ],
})
export class DocumentsModule {}
