import type { Evenement } from '@centre/contrats/competence';
import type { Formation } from '@centre/contrats/formation';
import { Injectable, Logger } from '@nestjs/common';
import {
  type Demande,
  ErreurModele,
  ModeleService,
} from '../modele/modele.service.js';
import {
  composerDonnees,
  CONSIGNE,
  lireElements,
  schemaReponse,
  verifierLibelle,
} from './consigne.js';
import { normaliser, rapprocher } from './rapprocher.js';

type Contexte = {
  formation: Formation;
  catalogue: string[];
  visees: string[];
  // L'évaluation compare plusieurs consignes.
  consigne?: string;
};

const PROCHES_MAX = 3;
const JETONS_MAX = 300;

const competence = (libelle: string, connue: boolean): Evenement => ({
  nom: 'competence',
  donnees: { libelle, connue },
});
const fin = (source: 'modele' | 'catalogue', complete: boolean): Evenement => ({
  nom: 'fin',
  donnees: { source, complete },
});

@Injectable()
export class PropositionService {
  private readonly journal = new Logger('Proposition');

  constructor(private readonly modele: ModeleService) {}

  async *proposer(
    { formation, catalogue, visees, consigne = CONSIGNE }: Contexte,
    abandon: AbortSignal,
  ): AsyncGenerator<Evenement> {
    // Le catalogue d'abord : aussitôt prêt, et sans modèle.
    const vues = new Set(visees.map(normaliser));
    const texte = `${formation.titre} ${formation.presentation}`;
    const nouvelles = catalogue.filter((l) => !vues.has(normaliser(l)));
    const proches = rapprocher(texte, nouvelles).slice(0, PROCHES_MAX);
    for (const libelle of proches) {
      vues.add(normaliser(libelle));
      yield competence(libelle, true);
    }

    const demande = {
      consigne,
      donnees: composerDonnees(formation),
      schema: schemaReponse,
      jetonsMax: JETONS_MAX,
    };
    const connues = new Map(catalogue.map((l) => [normaliser(l), l]));
    let recues = 0;
    let complete = false;
    try {
      for await (const element of this.interroger(demande, abandon)) {
        recues += 1;
        const libelle = verifierLibelle(element);
        const cle = normaliser(libelle ?? '');
        if (!libelle || vues.has(cle)) continue;
        vues.add(cle);
        yield competence(connues.get(cle) ?? libelle, connues.has(cle));
      }
      complete = true;
    } catch (erreur) {
      if (abandon.aborted) return;
      // Le message d'une autre erreur pourrait citer la réponse reçue.
      const cause = erreur instanceof ErreurModele ? erreur.message : '';
      this.journal.warn(`Proposition interrompue. ${cause}`);
    }
    yield complete || recues > 0
      ? fin('modele', complete)
      : fin('catalogue', true);
  }

  // Chaque élément de la liste, dès que le modèle l'a terminé.
  private async *interroger(demande: Demande, abandon: AbortSignal) {
    let texte = '';
    let lus = 0;
    for await (const morceau of this.modele.generer(demande, abandon)) {
      texte += morceau;
      const elements = lireElements(texte);
      yield* elements.slice(lus);
      lus = elements.length;
    }
    // La réponse entière doit encore suivre le schéma.
    schemaReponse.parse(JSON.parse(texte));
  }
}
