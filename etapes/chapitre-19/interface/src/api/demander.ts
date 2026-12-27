import type * as z from 'zod';
import {
  ErreurDelai,
  ErreurFormat,
  ErreurHttp,
  ErreurReseau,
} from './erreurs.ts';

const BASE: string = import.meta.env['VITE_API'] ?? '/api';

export type Reponse = { statut: number; corps: unknown };

export async function demander(
  chemin: string,
  options: RequestInit = {},
): Promise<Reponse> {
  const limite = AbortSignal.timeout(5_000);
  const signal = AbortSignal.any(
    options.signal ? [options.signal, limite] : [limite],
  );
  try {
    const reponse = await fetch(BASE + chemin, { ...options, signal });
    return { statut: reponse.status, corps: await reponse.json() };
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
  if (statut >= 400) throw new ErreurHttp(statut);
  const resultat = schema.safeParse(corps);
  if (!resultat.success) {
    throw new ErreurFormat('Réponse inattendue', { cause: resultat.error });
  }
  return resultat.data;
}

export function envoyerJson(chemin: string, valeur: unknown) {
  return demander(chemin, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(valeur),
  });
}
