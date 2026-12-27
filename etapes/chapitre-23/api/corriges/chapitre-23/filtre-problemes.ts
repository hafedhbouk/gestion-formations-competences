// Exercice 5 : le format de la RFC 9457, sans rompre le contrat existant.
import {
  type ArgumentsHost,
  Catch,
  type ExceptionFilter,
} from '@nestjs/common';
import type { Response } from 'express';
import { traduire } from '../../src/commun/filtre-erreurs.js';

@Catch()
export class FiltreProblemes implements ExceptionFilter {
  catch(erreur: unknown, hote: ArgumentsHost): void {
    const [status, corps] = traduire(erreur);
    const { motif, message, details } = corps;

    hote
      .switchToHttp()
      .getResponse<Response>()
      .status(status)
      .type('application/problem+json')
      .json({
        // Membres définis par la norme.
        type: `/problemes/${motif}`,
        title: message,
        status,
        // Extensions permises : l'interface les lit déjà.
        motif,
        message,
        details,
      });
  }
}
