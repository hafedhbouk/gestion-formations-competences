export type Motif =
  | 'formation-inconnue'
  | 'titre-deja-utilise'
  | 'session-inconnue'
  | 'session-commencee'
  | 'session-complete'
  | 'deja-inscrit'
  | 'apprenant-inconnu';

// Une règle du métier s'oppose à la demande. Rien ici ne parle d'HTTP.
export class Refus extends Error {
  override readonly name = 'Refus';

  constructor(
    readonly motif: Motif,
    message: string,
  ) {
    super(message);
  }
}
