import { Inject, Injectable } from '@nestjs/common';
import type { PersonneConnectee } from '../acces/decorateurs.js';
import { HORLOGE, type Horloge } from '../commun/horloge.js';
import { Refus } from '../commun/refus.js';
import type { ClientBase } from '../prisma/client.js';
import { BASE } from '../prisma/prisma.module.js';
import type {
  Inscription,
  Inscrit,
  MonInscription,
} from '@centre/contrats/inscription';
import {
  type Situation,
  verifierAttente,
  verifierInscription,
} from './regles.js';

const sessionInconnue = () =>
  new Refus('session-inconnue', "Cette session n'existe pas.");
const inscriptionInconnue = () =>
  new Refus('inscription-inconnue', "Cette inscription n'existe pas.");

type Transaction = Parameters<Parameters<ClientBase['transaction']>[0]>[0];
type Tables = Transaction['orm']['public'];

// La ligne reste verrouillée jusqu'à la fin de la transaction.
async function verrouiller(sessions: Tables['Session'], id: string) {
  const session = await sessions.where({ id }).forNoKeyUpdate().first();
  if (!session) throw sessionInconnue();
  return session;
}

// Le plus ancien d'abord ; l'identifiant départage deux instants égaux.
const enAttente = (inscriptions: Tables['Inscription']) =>
  inscriptions
    .where({ statut: 'en_attente' })
    .orderBy([(i) => i.inscriteLe.asc(), (i) => i.id.asc()]);

async function compterActives(
  inscriptions: Tables['Inscription'],
  sessionId: string,
): Promise<number> {
  const { inscrits } = await inscriptions
    .where({ sessionId, statut: 'active' })
    .aggregate((a) => ({ inscrits: a.count() }));
  return inscrits;
}

// À appeler quand la session est verrouillée.
async function attribuerPlace(
  inscriptions: Tables['Inscription'],
  { id: sessionId, capacite }: { id: string; capacite: number },
): Promise<void> {
  if ((await compterActives(inscriptions, sessionId)) >= capacite) return;
  const suivante = await enAttente(inscriptions).where({ sessionId }).first();
  if (!suivante) return;
  const { id } = suivante;
  await inscriptions.where({ id }).updateFirst({ statut: 'active' });
}

@Injectable()
export class InscriptionsService {
  constructor(
    @Inject(BASE) private readonly base: ClientBase,
    @Inject(HORLOGE) private readonly jour: Horloge,
  ) {}

  inscrire(sessionId: string, apprenantId: string): Promise<Inscription> {
    return this.base.transaction(async (tx) => {
      const situation = await this.lireSituation(tx, sessionId, apprenantId);
      verifierInscription(situation, this.jour());
      return tx.orm.public.Inscription.create({ sessionId, apprenantId });
    });
  }

  // La règle R6 : la place dans la liste suit l'instant de la demande.
  rejoindreAttente(
    sessionId: string,
    apprenantId: string,
  ): Promise<Inscription> {
    return this.base.transaction(async (tx) => {
      const situation = await this.lireSituation(tx, sessionId, apprenantId);
      verifierAttente(situation, this.jour());
      const { Inscription } = tx.orm.public;
      const statut = 'en_attente';
      return Inscription.create({ sessionId, apprenantId, statut });
    });
  }

  async listerInscrits(
    sessionId: string,
    personne: PersonneConnectee,
  ): Promise<Inscrit[]> {
    const { Session, Inscription } = this.base.orm.public;
    const session = await Session.first({ id: sessionId });
    if (!session) throw sessionInconnue();
    if (
      personne.role !== 'responsable' &&
      session.formateurId !== personne.id
    ) {
      throw new Refus('acces-refuse', "Vous n'animez pas cette session.");
    }
    const inscrits = await Inscription.where({ sessionId, statut: 'active' })
      .select('id', 'inscriteLe')
      .include('apprenant', (a) => a.select('id', 'nom'))
      .orderBy((i) => i.inscriteLe.asc())
      .all();
    // JSON n'a pas de type pour les dates : elles partent en texte.
    return inscrits.map((i) => ({
      ...i,
      inscriteLe: i.inscriteLe.toISOString(),
    }));
  }

  async listerMiennes(apprenantId: string): Promise<MonInscription[]> {
    const { Inscription } = this.base.orm.public;
    const lignes = await Inscription.where({ apprenantId })
      .select('id', 'statut')
      .include('session', (s) => s.include('formation'))
      .all();
    const attendues = lignes
      .filter(({ statut }) => statut === 'en_attente')
      .flatMap(({ session }) => session?.id ?? []);
    const files = await enAttente(Inscription)
      .where((i) => i.sessionId.in(attendues))
      .all();

    return lignes
      .flatMap(({ session, ...i }) => {
        if (!session) return [];
        const file = files.filter((f) => f.sessionId === session.id);
        const rang = file.findIndex((f) => f.id === i.id) + 1;
        return [{ ...i, rang: rang || null, session }];
      })
      .toSorted((a, b) => a.session.debut.localeCompare(b.session.debut));
  }

  // Les règles R4 et R7 : la place libérée revient à la liste d'attente.
  annuler(id: string, apprenantId: string): Promise<Inscription> {
    return this.base.transaction(async (tx) => {
      const { Inscription, Session } = tx.orm.public;
      // L'inscription d'une autre personne reste « inconnue ».
      const mienne = Inscription.where({ id, apprenantId });
      const inscription = await mienne.first();
      if (!inscription) throw inscriptionInconnue();
      if (inscription.statut === 'annulee') return inscription;

      // La session d'abord, comme partout : sinon, interblocage.
      const session = await verrouiller(Session, inscription.sessionId);
      const annuleeLe = this.jour();
      if (annuleeLe >= session.debut) {
        throw new Refus('annulation-impossible', 'La session a commencé.');
      }
      const annulee = await mienne.updateFirst({
        statut: 'annulee',
        annuleeLe,
      });
      if (!annulee) throw inscriptionInconnue();
      await attribuerPlace(Inscription, session);
      return annulee;
    });
  }

  private async lireSituation(
    tx: Transaction,
    sessionId: string,
    apprenantId: string,
  ): Promise<Situation> {
    const { Session, Inscription } = tx.orm.public;
    const session = await verrouiller(Session, sessionId);
    const inscrits = await compterActives(Inscription, sessionId);
    const mienne = await Inscription.where({ sessionId, apprenantId })
      .where((i) => i.statut.in(['active', 'en_attente']))
      .first();
    const statut = mienne?.statut === 'annulee' ? undefined : mienne?.statut;
    return { ...session, inscrits, statut };
  }
}
