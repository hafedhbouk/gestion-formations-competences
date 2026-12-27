export type Resultat<T, E> =
  | { ok: true; valeur: T }
  | { ok: false; erreur: E };

export function succes<T>(valeur: T): { ok: true; valeur: T } {
  return { ok: true, valeur };
}

export function echec<E>(erreur: E): { ok: false; erreur: E } {
  return { ok: false, erreur };
}
