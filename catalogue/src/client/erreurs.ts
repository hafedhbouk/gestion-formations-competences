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
