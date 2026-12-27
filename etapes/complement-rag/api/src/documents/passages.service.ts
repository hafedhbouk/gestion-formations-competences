import type { Document } from '@centre/contrats/document';
import type { Role } from '@centre/contrats/compte';
import { Inject, Injectable } from '@nestjs/common';
import { Refus } from '../commun/refus.js';
import type { ClientBase } from '../prisma/client.js';
import { BASE } from '../prisma/prisma.module.js';
import { type Audience, enTexte, type Rubrique } from './decouper.js';
import { VecteursService } from './vecteurs.service.js';

export type PassageTrouve = {
  documentId: string;
  ancre: string;
  titre: string;
  rubrique: string;
  texte: string;
  distance: number;
};

const audiences = (role: Role): Audience[] =>
  role === 'apprenant' ? ['tous'] : ['tous', 'equipe'];

@Injectable()
export class PassagesService {
  constructor(
    @Inject(BASE) private readonly base: ClientBase,
    private readonly vecteurs: VecteursService,
  ) {}

  // La nouvelle version remplace l'ancienne, entièrement ou pas du tout.
  async remplacer(rubriques: Rubrique[]): Promise<void> {
    // L'appel au modèle reste hors de la transaction.
    const vecteurs = await this.vecteurs.calculer(rubriques.map(enTexte));
    const { modele } = this.vecteurs;
    const lignes = rubriques.map((rubrique, i) => ({
      ...rubrique,
      modele,
      vecteur: vecteurs[i] ?? [],
    }));
    await this.base.transaction(async (tx) => {
      const { Passage } = tx.orm.public;
      await Passage.where((p) => p.documentId.isNotNull()).deleteAll();
      await Passage.createAll(lignes);
    });
  }

  // Le droit de lire est dans la requête : un passage réservé ne sort
  // jamais de la base, et ne prend la place d'aucun autre.
  async chercher(
    question: string,
    role: Role,
    limite: number,
  ): Promise<PassageTrouve[]> {
    const [vecteur = []] = await this.vecteurs.calculer([question]);
    const { modele } = this.vecteurs;
    const requete = this.base.sql.public.passage
      .select('ancre', 'titre', 'rubrique', 'texte')
      .select('documentId', (p) => p.document_id)
      .select('distance', (p, f) => f.cosineDistance(p.vecteur, vecteur))
      .where((p, f) =>
        f.and(f.eq(p.modele, modele), f.in(p.audience, audiences(role))),
      )
      .orderBy((p, f) => f.cosineDistance(p.vecteur, vecteur))
      .limit(limite)
      .build();
    return this.base.query(requete);
  }

  // Interdit ou inexistant : la même réponse, pour ne rien révéler.
  async lire(id: string, role: Role): Promise<Document> {
    const passages = await this.base.orm.public.Passage.where({
      documentId: id,
    })
      .where((p) => p.audience.in(audiences(role)))
      .orderBy((p) => p.rang.asc())
      .all();
    const [premier] = passages;
    if (!premier) {
      throw new Refus('document-inconnu', "Ce document n'existe pas.");
    }
    const rubriques = passages.map(({ ancre, rubrique, texte }) => ({
      ancre,
      titre: rubrique,
      texte,
    }));
    return { id, titre: premier.titre, rubriques };
  }
}
