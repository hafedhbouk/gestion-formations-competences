import {
  type CanActivate,
  type ExecutionContext,
  Injectable,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { PUBLIQUE, type RequeteIdentifiee } from './decorateurs.js';
import { JetonsService } from './jetons.service.js';

@Injectable()
export class GardeAuthentification implements CanActivate {
  constructor(
    private readonly reflector: Reflector,
    private readonly jetons: JetonsService,
  ) {}

  async canActivate(contexte: ExecutionContext): Promise<boolean> {
    const publique = this.reflector.getAllAndOverride<boolean>(PUBLIQUE, [
      contexte.getHandler(),
      contexte.getClass(),
    ]);
    if (publique) return true;

    const requete = contexte.switchToHttp().getRequest<RequeteIdentifiee>();
    const [type, jeton] = requete.headers.authorization?.split(' ') ?? [];
    requete.personne = await this.jetons.lire(type === 'Bearer' ? jeton : '');
    return true;
  }
}
