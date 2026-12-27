import {
  applyDecorators,
  createParamDecorator,
  type ExecutionContext,
  SetMetadata,
} from '@nestjs/common';
import { ApiBearerAuth } from '@nestjs/swagger';
import type { Request } from 'express';
import { ReponseErreur } from '../commun/reponse.js';
import type { Role } from '@centre/contrats/compte';

export type PersonneConnectee = { id: string; role: Role };
export type RequeteIdentifiee = Request & { personne?: PersonneConnectee };

export const PUBLIQUE = 'publique';
export const ROLES = 'roles';

// Sans ce décorateur, une route exige une personne connectée.
export const Publique = () => SetMetadata(PUBLIQUE, true);

// Sans rôle indiqué, toute personne connectée convient.
export const Reservee = (...roles: Role[]) =>
  applyDecorators(
    SetMetadata(ROLES, roles),
    ApiBearerAuth(),
    ReponseErreur(401, 'Personne non connectée'),
    ReponseErreur(403, 'Accès refusé'),
  );

export const Personne = createParamDecorator(
  (_donnee: unknown, contexte: ExecutionContext) =>
    contexte.switchToHttp().getRequest<RequeteIdentifiee>().personne,
);
