import type {
  CompetenceAcquise,
  SuiviSession,
} from '@centre/contrats/competence';
import type { SessionSituee } from '@centre/contrats/session';
import { Inject, Injectable } from '@nestjs/common';
import { HORLOGE, type Horloge } from '../commun/horloge.js';
import { Refus } from '../commun/refus.js';
import type { ClientBase } from '../prisma/client.js';
import { BASE } from '../prisma/prisma.module.js';

export type DemandeValidation = {
  sessionId: string;
  competenceId: string;
  apprenantId: string;
};

@Injectable()
export class CompetencesService {
  constructor(
    @Inject(BASE) private readonly base: ClientBase,
    @Inject(HORLOGE) private readonly jour: Horloge,
  ) {}

  // Les critères d'acceptation de US7.
  async valider(demande: DemandeValidation, formateurId: string) {
    const { sessionId, competenceId, apprenantId } = demande;
    const { CompetenceVisee, CompetenceAcquise } = this.base.orm.public;
    const session = await this.trouverAnimee(sessionId, formateurId);
    if (this.jour() <= session.fin) {
      throw new Refus('session-non-terminee', "La session n'est pas terminée.");
    }
    await this.verifierInscrit(sessionId, apprenantId);

    const { formationId } = session;
    if (!(await CompetenceVisee.first({ formationId, competenceId }))) {
      throw new Refus(
        'competence-non-visee',
        'La formation ne vise pas cette compétence.',
      );
    }
    // Déjà acquise : la première validation est conservée.
    await CompetenceAcquise.upsert({
      create: { ...demande, formateurId, valideeLe: this.jour() },
      update: {},
    });
  }

  async retirer(demande: DemandeValidation, formateurId: string) {
    await this.trouverAnimee(demande.sessionId, formateurId);
    await this.base.orm.public.CompetenceAcquise.where(demande).deleteAll();
  }

  async listerMiennes(apprenantId: string): Promise<CompetenceAcquise[]> {
    const { CompetenceAcquise } = this.base.orm.public;
    const lignes = await CompetenceAcquise.where({ apprenantId })
      .include('competence')
      .include('formateur', (f) => f.select('nom'))
      .orderBy((c) => c.valideeLe.asc())
      .all();
    return lignes.map(({ competence, formateur, valideeLe }) => ({
      ...competence,
      valideeLe,
      formateur: formateur?.nom ?? 'Compte supprimé',
    }));
  }

  async listerSessions(formateurId: string): Promise<SessionSituee[]> {
    return this.base.orm.public.Session.where({ formateurId })
      .include('formation')
      .orderBy((s) => s.debut.asc())
      .all();
  }

  async suivre(sessionId: string, formateurId: string): Promise<SuiviSession> {
    const session = await this.trouverAnimee(sessionId, formateurId);
    const { CompetenceVisee, Inscription } = this.base.orm.public;
    const { formationId } = session;

    const [visees, inscriptions] = await Promise.all([
      CompetenceVisee.where({ formationId }).include('competence').all(),
      Inscription.where({ sessionId, statut: 'active' })
        .include('apprenant', (a) =>
          a
            .select('id', 'nom')
            .include('acquises', (c) => c.select('competenceId')),
        )
        .all(),
    ]);
    return {
      session,
      terminee: this.jour() > session.fin,
      competences: visees.map(({ competence }) => competence),
      apprenants: inscriptions.flatMap(({ apprenant }) =>
        apprenant
          ? {
              ...apprenant,
              acquises: apprenant.acquises.map((c) => c.competenceId),
            }
          : [],
      ),
    };
  }

  private async trouverAnimee(id: string, formateurId: string) {
    const session = await this.base.orm.public.Session.where({ id })
      .include('formation')
      .first();
    if (!session) {
      throw new Refus('session-inconnue', "Cette session n'existe pas.");
    }
    if (session.formateurId !== formateurId) {
      throw new Refus('acces-refuse', "Vous n'animez pas cette session.");
    }
    return session;
  }

  private async verifierInscrit(sessionId: string, apprenantId: string) {
    const inscriptions = await this.base.orm.public.Inscription.where({
      sessionId,
      apprenantId,
    }).all();
    if (inscriptions.some((i) => i.statut === 'active')) return;
    throw inscriptions.some((i) => i.statut === 'annulee')
      ? new Refus('inscription-annulee', 'Cette inscription est annulée.')
      : new Refus('inscription-inconnue', "Cette inscription n'existe pas.");
  }
}
