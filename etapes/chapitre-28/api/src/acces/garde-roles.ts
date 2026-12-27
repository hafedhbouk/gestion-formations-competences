import {
  type CanActivate,
  type ExecutionContext,
  Injectable,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { Refus } from '../commun/refus.js';
import type { Role } from '@centre/contrats/compte';
import { type RequeteIdentifiee, ROLES } from './decorateurs.js';

@Injectable()
export class GardeRoles implements CanActivate {
  constructor(private readonly reflector: Reflector) {}

  canActivate(contexte: ExecutionContext): boolean {
    const roles = this.reflector.get<Role[] | undefined>(
      ROLES,
      contexte.getHandler(),
    );
    if (!roles?.length) return true;

    const { personne } = contexte
      .switchToHttp()
      .getRequest<RequeteIdentifiee>();
    if (personne && roles.includes(personne.role)) return true;
    throw new Refus(
      'role-insuffisant',
      'Votre rôle ne permet pas cette action.',
    );
  }
}
