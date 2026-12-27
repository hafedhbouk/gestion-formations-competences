import type { Role } from '@centre/contrats/compte';
import type { ReponseDocuments, Source } from '@centre/contrats/document';
import { Injectable, Logger } from '@nestjs/common';
import { Refus } from '../commun/refus.js';
import { ErreurModele, ModeleService } from '../modele/modele.service.js';
import {
  composerDonnees,
  CONSIGNE,
  schemaRedaction,
  verifier,
} from './consigne.js';
import { PassagesService, type PassageTrouve } from './passages.service.js';
import { VecteursService } from './vecteurs.service.js';

const PASSAGES_MAX = 4;
const JETONS_MAX = 400;

// L'adresse vient de la base, jamais du modèle.
const enSource = ({ documentId, ancre, titre, rubrique }: PassageTrouve) =>
  ({ titre, rubrique, lien: `/documents/${documentId}#${ancre}` }) as Source;

const INTROUVABLE: ReponseDocuments = {
  statut: 'introuvable',
  reponse: 'Je ne trouve pas la réponse dans les documents du centre.',
  sources: [],
};

@Injectable()
export class ReponseService {
  private readonly journal = new Logger('Documents');

  constructor(
    private readonly passages: PassagesService,
    private readonly vecteurs: VecteursService,
    private readonly modele: ModeleService,
  ) {}

  async repondre(
    question: string,
    role: Role,
    abandon: AbortSignal,
  ): Promise<ReponseDocuments> {
    const { distanceMax } = this.vecteurs;
    const trouves = await this.chercher(question, role);
    const proches = trouves.filter((p) => p.distance <= distanceMax);
    // Rien d'assez proche : le modèle n'est pas appelé.
    if (proches.length === 0) return INTROUVABLE;

    try {
      const redaction = await this.rediger(question, proches, abandon);
      if (!redaction.trouve) return INTROUVABLE;
      const cites = verifier(redaction, proches);
      if (cites.length > 0) {
        const { reponse } = redaction;
        return { statut: 'repondu', reponse, sources: cites.map(enSource) };
      }
      this.journal.warn('Réponse écartée : aucun extrait exact.');
    } catch (erreur) {
      if (abandon.aborted) throw erreur;
      const cause = erreur instanceof ErreurModele ? erreur.message : '';
      this.journal.warn(`Réponse non rédigée. ${cause}`);
    }
    return {
      statut: 'extraits',
      reponse: 'Ces passages peuvent vous aider.',
      sources: proches.map(enSource),
    };
  }

  private async chercher(question: string, role: Role) {
    try {
      return await this.passages.chercher(question, role, PASSAGES_MAX);
    } catch (erreur) {
      const cause = erreur instanceof Error ? erreur.name : '';
      this.journal.error(`Recherche impossible. ${cause}`);
      throw new Refus(
        'recherche-indisponible',
        'La recherche est indisponible. Réessayez plus tard.',
      );
    }
  }

  private async rediger(
    question: string,
    passages: PassageTrouve[],
    abandon: AbortSignal,
  ) {
    const demande = {
      consigne: CONSIGNE,
      donnees: composerDonnees(question, passages),
      schema: schemaRedaction,
      jetonsMax: JETONS_MAX,
    };
    // Rien ne s'affiche avant la fin : les extraits doivent être vérifiés.
    let texte = '';
    for await (const morceau of this.modele.generer(demande, abandon)) {
      texte += morceau;
    }
    return schemaRedaction.parse(JSON.parse(texte));
  }
}
