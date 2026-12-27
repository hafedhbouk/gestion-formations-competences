import { type Erreur, schemaErreur } from '@centre/contrats/erreur';

export class ErreurReseau extends Error {
  override readonly name = 'ErreurReseau';
}

export class ErreurDelai extends Error {
  override readonly name = 'ErreurDelai';
}

// Le serveur a répondu 4xx ou 5xx, avec ou sans le corps convenu.
export class ErreurHttp extends Error {
  override readonly name = 'ErreurHttp';
  readonly statut: number;
  readonly corps: Erreur | undefined;

  constructor(statut: number, corps?: unknown) {
    super(`Le serveur a répondu ${statut}`);
    this.statut = statut;
    this.corps = schemaErreur.safeParse(corps).data;
  }
}

export class ErreurFormat extends Error {
  override readonly name = 'ErreurFormat';
}

export function expliquerErreur(erreur: unknown): string {
  if (erreur instanceof ErreurReseau || erreur instanceof ErreurDelai) {
    return 'Le serveur ne répond pas. Vérifiez votre connexion.';
  }
  if (erreur instanceof ErreurHttp) {
    const { statut, corps } = erreur;
    if (statut === 429) return 'Trop de demandes. Réessayez un peu plus tard.';
    // Un refus du métier porte un message écrit pour la personne.
    if (statut < 500 && corps && !corps.motif.startsWith('http-')) {
      return corps.message;
    }
    if (statut === 404) return 'Cette page n’existe pas ou n’existe plus.';
  }
  return 'Le service rencontre un problème. Réessayez plus tard.';
}

// Une réponse incorrecte ou un refus (4xx) ne changera pas tout seul.
export function meriteUnNouvelEssai(erreur: Error): boolean {
  if (erreur instanceof ErreurHttp) return erreur.statut >= 500;
  return !(erreur instanceof ErreurFormat);
}
