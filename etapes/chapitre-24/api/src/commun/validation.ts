import {
  BadRequestException,
  StandardSchemaValidationPipe,
} from '@nestjs/common';
import { z } from 'zod';

// Zod rédige ses messages en français dans toute l'application.
z.config(z.locales.fr());

export type Detail = { champ: string; message: string };

export class DonneesInvalides extends BadRequestException {
  constructor(readonly details: Detail[]) {
    super('Les données envoyées sont invalides.');
  }
}

export const tubeValidation = new StandardSchemaValidationPipe({
  exceptionFactory: (problemes) =>
    new DonneesInvalides(
      problemes.map(({ path = [], message }) => ({
        champ: path
          .map((p) => String(typeof p === 'object' ? p.key : p))
          .join('.'),
        message,
      })),
    ),
});
