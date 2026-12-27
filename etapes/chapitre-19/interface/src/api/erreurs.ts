export class ErreurReseau extends Error {
  override readonly name = 'ErreurReseau';
}

export class ErreurDelai extends Error {
  override readonly name = 'ErreurDelai';
}

export class ErreurHttp extends Error {
  override readonly name = 'ErreurHttp';
  readonly statut: number;

  constructor(statut: number) {
    super(`Le serveur a répondu ${statut}`);
    this.statut = statut;
  }
}

export class ErreurFormat extends Error {
  override readonly name = 'ErreurFormat';
}

export function expliquerErreur(erreur: Error): string {
  if (erreur instanceof ErreurHttp && erreur.statut === 404) {
    return 'Cette page n’existe pas ou n’existe plus.';
  }
  if (erreur instanceof ErreurReseau || erreur instanceof ErreurDelai) {
    return 'Le serveur ne répond pas. Vérifiez votre connexion.';
  }
  return 'Le service rencontre un problème. Réessayez plus tard.';
}

// Une réponse incorrecte ou un refus (4xx) ne changera pas tout seul.
export function meriteUnNouvelEssai(erreur: Error): boolean {
  if (erreur instanceof ErreurHttp) return erreur.statut >= 500;
  return !(erreur instanceof ErreurFormat);
}
