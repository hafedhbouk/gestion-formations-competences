import type { Erreur, Motif } from '@centre/contrats/erreur';
import {
  type ArgumentsHost,
  Catch,
  type ExceptionFilter,
  HttpException,
  HttpStatus,
  Logger,
} from '@nestjs/common';
import type { Response } from 'express';
import { Refus } from './refus.js';
import { DonneesInvalides } from './validation.js';

const STATUTS: Record<Motif, number> = {
  'formation-inconnue': HttpStatus.NOT_FOUND,
  'titre-deja-utilise': HttpStatus.CONFLICT,
  'session-inconnue': HttpStatus.NOT_FOUND,
  'session-commencee': HttpStatus.CONFLICT,
  'session-complete': HttpStatus.CONFLICT,
  'session-non-terminee': HttpStatus.CONFLICT,
  'deja-inscrit': HttpStatus.CONFLICT,
  'deja-en-attente': HttpStatus.CONFLICT,
  'places-disponibles': HttpStatus.CONFLICT,
  'inscription-inconnue': HttpStatus.NOT_FOUND,
  'inscription-annulee': HttpStatus.CONFLICT,
  'annulation-impossible': HttpStatus.CONFLICT,
  'competence-non-visee': HttpStatus.CONFLICT,
  'formateur-inconnu': HttpStatus.CONFLICT,
  'identifiants-incorrects': HttpStatus.UNAUTHORIZED,
  'non-connecte': HttpStatus.UNAUTHORIZED,
  'role-insuffisant': HttpStatus.FORBIDDEN,
  'acces-refuse': HttpStatus.FORBIDDEN,
  'courriel-deja-utilise': HttpStatus.CONFLICT,
  'compte-inconnu': HttpStatus.NOT_FOUND,
  'aucune-competence-validee': HttpStatus.CONFLICT,
  'attestation-inconnue': HttpStatus.NOT_FOUND,
  'document-inconnu': HttpStatus.NOT_FOUND,
  'recherche-indisponible': HttpStatus.SERVICE_UNAVAILABLE,
};

export function traduire(erreur: unknown): [statut: number, corps: Erreur] {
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
    const reponse = hote.switchToHttp().getResponse<Response>();
    // HTTP demande d'indiquer, avec un 401, comment s'identifier.
    if (statut === 401) reponse.setHeader('WWW-Authenticate', 'Bearer');
    reponse.status(statut).json(corps);
  }
}
