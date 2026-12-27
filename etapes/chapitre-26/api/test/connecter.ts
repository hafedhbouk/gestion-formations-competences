import type { INestApplication } from '@nestjs/common';
import { JetonsService } from '../src/acces/jetons.service.js';
import type { Role } from '../src/comptes/compte.js';

// L'en-tête d'une personne connectée, sans passer par le mot de passe.
export async function enTete(
  app: INestApplication,
  role: Role,
  id = 'essai',
): Promise<{ authorization: string }> {
  const jeton = await app.get(JetonsService).signer({ id, role });
  return { authorization: `Bearer ${jeton}` };
}
