import { Module } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import type { Environnement } from '../configuration/environnement.js';
import {
  ModeleService,
  REGLAGES_MODELE,
  type ReglagesModele,
} from './modele.service.js';

@Module({
  providers: [
    ModeleService,
    {
      provide: REGLAGES_MODELE,
      inject: [ConfigService],
      useFactory: (
        config: ConfigService<Environnement, true>,
      ): ReglagesModele => ({
        url: config.get('MODELE_URL', { infer: true }),
        cle: config.get('MODELE_CLE', { infer: true }),
        nom: config.get('MODELE_NOM', { infer: true }),
        delaiMs: config.get('MODELE_DELAI_MS', { infer: true }),
      }),
    },
  ],
  exports: [ModeleService],
})
export class ModeleModule {}
