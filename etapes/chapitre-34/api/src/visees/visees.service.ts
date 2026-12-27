import type { Competence } from '@centre/contrats/competence';
import { Inject, Injectable } from '@nestjs/common';
import { Refus } from '../commun/refus.js';
import type { ClientBase } from '../prisma/client.js';
import { BASE } from '../prisma/prisma.module.js';

@Injectable()
export class ViseesService {
  constructor(@Inject(BASE) private readonly base: ClientBase) {}

  async listerCatalogue(): Promise<string[]> {
    const { Competence } = this.base.orm.public;
    const toutes = await Competence.orderBy((c) => c.libelle.asc()).all();
    return toutes.map(({ libelle }) => libelle);
  }

  async lister(formationId: string): Promise<Competence[]> {
    const visees = await this.base.orm.public.CompetenceVisee.where({
      formationId,
    })
      .include('competence')
      .all();
    return visees
      .map(({ competence }) => competence)
      .toSorted((a, b) => a.libelle.localeCompare(b.libelle, 'fr'));
  }

  // La liste reçue remplace l'ancienne, entièrement ou pas du tout.
  async remplacer(formationId: string, libelles: string[]) {
    await this.base.transaction(async (tx) => {
      const { Formation, Competence, CompetenceVisee } = tx.orm.public;
      const formation = await Formation.where({ id: formationId })
        .forNoKeyUpdate()
        .first();
      if (!formation) {
        throw new Refus('formation-inconnue', "Cette formation n'existe pas.");
      }
      await CompetenceVisee.where({ formationId }).deleteAll();
      // Toujours le même ordre : deux listes ne s'attendent pas l'une l'autre.
      for (const libelle of libelles.toSorted()) {
        const { id: competenceId } = await Competence.upsert({
          create: { libelle },
          update: { libelle },
          conflictOn: ['libelle'],
        });
        await CompetenceVisee.create({ formationId, competenceId });
      }
    });
    return this.lister(formationId);
  }
}
