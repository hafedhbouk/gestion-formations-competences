import { randomUUID } from 'node:crypto';
import { Injectable } from '@nestjs/common';
import { FormationsService } from '../formations/formations.service.js';

export interface Session {
  id: string;
  formationId: string;
  capacite: number;
}

@Injectable()
export class SessionsService {
  constructor(private readonly formations: FormationsService) {}

  async ouvrir(formationId: string, capacite: number): Promise<Session> {
    const formation = await this.formations.trouver(formationId);
    if (!formation) {
      throw new Error(`Formation inconnue : ${formationId}`);
    }
    return { id: randomUUID(), formationId, capacite };
  }
}
