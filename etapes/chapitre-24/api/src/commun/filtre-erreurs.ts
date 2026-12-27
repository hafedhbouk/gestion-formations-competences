import {
  type ArgumentsHost,
  Catch,
  type ExceptionFilter,
  HttpException,
  HttpStatus,
  Logger,
} from '@nestjs/common';
import type { Response } from 'express';
import { type Motif, Refus } from './refus.js';
import { type Detail, DonneesInvalides } from './validation.js';

const STATUTS: Record<Motif, number> = {
  'formation-inconnue': HttpStatus.NOT_FOUND,
  'titre-deja-utilise': HttpStatus.CONFLICT,
  'session-inconnue': HttpStatus.NOT_FOUND,
  'session-commencee': HttpStatus.CONFLICT,
  'session-complete': HttpStatus.CONFLICT,
  'deja-inscrit': HttpStatus.CONFLICT,
  'apprenant-inconnu': HttpStatus.UNPROCESSABLE_ENTITY,
};

export type Corps = { motif: string; message: string; details?: Detail[] };

export function traduire(erreur: unknown): [statut: number, corps: Corps] {
  if (erreur instanceof Refus) {
    const { motif, message } = erreur;
    return [STATUTS[motif], { motif, message }];
  }
  if (erreur instanceof DonneesInvalides) {
    const { message, details } = erreur;
    return [400, { motif: 'donnees-invalides', message, details }];
  }
  if (erreur instanceof HttpException) {
    const statut = erreur.getStatus();
    return [statut, { motif: `http-${statut}`, message: erreur.message }];
  }
  return [500, { motif: 'erreur-interne', message: 'Erreur interne.' }];
}

@Catch()
export class FiltreErreurs implements ExceptionFilter {
  private readonly journal = new Logger(FiltreErreurs.name);

  catch(erreur: unknown, hote: ArgumentsHost): void {
    const [statut, corps] = traduire(erreur);
    // Une panne se lit dans le journal, jamais dans la réponse.
    if (statut >= 500) this.journal.error(erreur);
    hote.switchToHttp().getResponse<Response>().status(statut).json(corps);
  }
}
