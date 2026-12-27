import { type Attestation, normaliserCode } from '@centre/contrats/attestation';
import { Inject, Injectable } from '@nestjs/common';
import { HORLOGE, type Horloge } from '../commun/horloge.js';
import { Refus } from '../commun/refus.js';
import type { ClientBase } from '../prisma/client.js';
import { BASE } from '../prisma/prisma.module.js';
import { tirerCode } from './code.js';

type Transaction = Parameters<Parameters<ClientBase['transaction']>[0]>[0];
type Tables = Transaction['orm']['public'];
type Validation = { competenceId: string; valideeLe: string };

// Deux listes égales disent la même chose des mêmes compétences.
const resumer = (validations: Validation[]) =>
  validations
    .map(({ competenceId, valideeLe }) => `${competenceId} ${valideeLe}`)
    .toSorted()
    .join('\n');

@Injectable()
export class AttestationsService {
  constructor(
    @Inject(BASE) private readonly base: ClientBase,
    @Inject(HORLOGE) private readonly jour: Horloge,
  ) {}

  // Les règles R8 et R9.
  async obtenir(sessionId: string, apprenantId: string): Promise<Attestation> {
    const code = await this.base.transaction(async (tx) => {
      const { Session, Utilisateur } = tx.orm.public;
      // Deux demandes ensemble passent l'une après l'autre.
      const apprenant = await Utilisateur.where({ id: apprenantId })
        .forNoKeyUpdate()
        .first();
      const session = await Session.where({ id: sessionId })
        .include('formation')
        .first();
      const validations = await this.lireValidations(
        tx.orm.public,
        sessionId,
        apprenantId,
      );
      if (!apprenant || !session?.formation || validations.length === 0) {
        throw new Refus(
          'aucune-competence-validee',
          "Aucune compétence n'est validée pour cette session.",
        );
      }

      const { Attestation, LigneAttestation } = tx.orm.public;
      const precedentes = await Attestation.where({ sessionId, apprenantId })
        .include('lignes')
        .all();
      const etat = resumer(validations);
      const deja = precedentes.find((a) => resumer(a.lignes) === etat);
      if (deja) return deja.code;

      const { code } = await Attestation.create({
        code: tirerCode(),
        sessionId,
        apprenantId,
        emiseLe: this.jour(),
        nom: apprenant.nom,
        formation: session.formation.titre,
        debut: session.debut,
        fin: session.fin,
      });
      for (const { competenceId, valideeLe, ...v } of validations) {
        await LigneAttestation.create({
          code,
          competenceId,
          valideeLe,
          libelle: v.competence?.libelle ?? '',
          formateur: v.formateur?.nom ?? '',
        });
      }
      return code;
    });
    return this.verifier(code);
  }

  async verifier(saisie: string): Promise<Attestation> {
    const code = normaliserCode(saisie);
    const attestation =
      code &&
      (await this.base.orm.public.Attestation.where({ code })
        .include('lignes', (l) => l.orderBy((x) => x.libelle.asc()))
        .first());
    if (!attestation) {
      throw new Refus(
        'attestation-inconnue',
        'Aucune attestation ne porte ce code.',
      );
    }
    const { sessionId, apprenantId, lignes, ...contenu } = attestation;
    const actuelles = await this.lireValidations(
      this.base.orm.public,
      sessionId,
      apprenantId,
    );
    const maintenues = new Set(actuelles.map((v) => resumer([v])));
    return {
      ...contenu,
      valable: lignes.every((l) => maintenues.has(resumer([l]))),
      competences: lignes.map(({ libelle, valideeLe, formateur }) => ({
        libelle,
        valideeLe,
        formateur,
      })),
    };
  }

  private lireValidations(
    { CompetenceAcquise }: Pick<Tables, 'CompetenceAcquise'>,
    sessionId: string,
    apprenantId: string,
  ) {
    return CompetenceAcquise.where({ sessionId, apprenantId })
      .include('competence')
      .include('formateur', (f) => f.select('nom'))
      .all();
  }
}
