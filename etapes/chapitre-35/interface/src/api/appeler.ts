import type * as z from 'zod';
import {
  ErreurDelai,
  ErreurFormat,
  ErreurHttp,
  ErreurReseau,
} from './erreurs.ts';

export const BASE: string = import.meta.env['VITE_API'] ?? '/api';

export type Reponse = { statut: number; corps: unknown };

// Une requête et sa réponse, sans rien savoir de la personne connectée.
export async function appeler(
  chemin: string,
  options: RequestInit = {},
): Promise<Reponse> {
  const limite = AbortSignal.timeout(5_000);
  const signal = AbortSignal.any(
    options.signal ? [options.signal, limite] : [limite],
  );
  try {
    const reponse = await fetch(BASE + chemin, { ...options, signal });
    const { status: statut } = reponse;
    return { statut, corps: statut === 204 ? null : await reponse.json() };
  } catch (cause) {
    if (options.signal?.aborted) throw cause;
    if (limite.aborted) throw new ErreurDelai('Délai dépassé', { cause });
    if (cause instanceof SyntaxError) {
      throw new ErreurFormat('Le corps n’est pas du JSON', { cause });
    }
    throw new ErreurReseau('Le serveur est injoignable', { cause });
  }
}

export function verifier<S extends z.ZodType>(
  { statut, corps }: Reponse,
  schema: S,
): z.output<S> {
  if (statut >= 400) throw new ErreurHttp(statut, corps);
  const resultat = schema.safeParse(corps);
  if (!resultat.success) {
    throw new ErreurFormat('Réponse inattendue', { cause: resultat.error });
  }
  return resultat.data;
}

export const enJson = (method: string, valeur: unknown): RequestInit => ({
  method,
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(valeur),
});
