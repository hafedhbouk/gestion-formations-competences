import { createHash, randomBytes, randomUUID } from 'node:crypto';
import { Inject, Injectable, Logger } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { z } from 'zod';
import { Refus } from '../commun/refus.js';
import { type Compte, schemaRole } from '@centre/contrats/compte';
import type { ClientBase } from '../prisma/client.js';
import { BASE } from '../prisma/prisma.module.js';
import type { PersonneConnectee } from './decorateurs.js';

export const DUREE_RENOUVELLEMENT = 7 * 24 * 3600 * 1000;

const schemaContenu = z.object({ sub: z.string(), role: schemaRole });

const empreinteDe = (valeur: string) =>
  createHash('sha256').update(valeur).digest('base64url');

const nonConnecte = () => new Refus('non-connecte', 'Connectez-vous.');

@Injectable()
export class JetonsService {
  private readonly journal = new Logger('Sécurité');

  constructor(
    private readonly jwt: JwtService,
    @Inject(BASE) private readonly base: ClientBase,
  ) {}

  signer({ id, role }: PersonneConnectee): Promise<string> {
    return this.jwt.signAsync({ sub: id, role });
  }

  async lire(jeton = ''): Promise<PersonneConnectee> {
    try {
      const contenu: unknown = await this.jwt.verifyAsync(jeton);
      const { sub, role } = schemaContenu.parse(contenu);
      return { id: sub, role };
    } catch {
      throw nonConnecte();
    }
  }

  async ouvrir(utilisateurId: string): Promise<string> {
    const valeur = randomBytes(32).toString('base64url');
    await this.base.orm.public.JetonRenouvellement.create({
      empreinte: empreinteDe(valeur),
      utilisateurId,
      famille: randomUUID(),
      expireLe: new Date(Date.now() + DUREE_RENOUVELLEMENT),
    });
    return valeur;
  }

  // Chaque valeur sert une fois. Revue une seconde fois, elle a été copiée.
  async renouveler(
    valeur: string,
  ): Promise<{ valeur: string; compte: Compte }> {
    const suite = await this.base.transaction(async (tx) => {
      const { JetonRenouvellement, Utilisateur } = tx.orm.public;
      const jeton = await JetonRenouvellement.where({
        empreinte: empreinteDe(valeur),
      })
        .forNoKeyUpdate()
        .first();
      if (!jeton || jeton.expireLe <= new Date()) return undefined;

      const { empreinte, utilisateurId, famille, expireLe } = jeton;
      if (jeton.utiliseLe) {
        await JetonRenouvellement.where({ famille }).deleteAll();
        this.journal.warn(`jeton réutilisé, compte ${utilisateurId}`);
        return undefined;
      }

      const nouvelle = randomBytes(32).toString('base64url');
      await JetonRenouvellement.where({ empreinte }).updateFirst({
        utiliseLe: new Date(),
      });
      await JetonRenouvellement.create({
        empreinte: empreinteDe(nouvelle),
        utilisateurId,
        famille,
        expireLe,
      });
      const compte = await Utilisateur.first({ id: utilisateurId });
      return compte && { valeur: nouvelle, compte };
    });
    if (!suite) throw nonConnecte();
    return suite;
  }

  async fermer(valeur: string): Promise<void> {
    const { JetonRenouvellement } = this.base.orm.public;
    const empreinte = empreinteDe(valeur);
    const jeton = await JetonRenouvellement.first({ empreinte });
    if (!jeton) return;
    await JetonRenouvellement.where({ famille: jeton.famille }).deleteAll();
  }
}
