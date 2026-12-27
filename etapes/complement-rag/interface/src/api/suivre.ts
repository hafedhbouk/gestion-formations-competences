import { type Bloc, lireBlocs } from '@centre/contrats/flux';
import { BASE } from './appeler.ts';
import { avecAcces } from './demander.ts';
import { ErreurFormat, ErreurHttp, ErreurReseau } from './erreurs.ts';

type Ouverture = { statut: number; reponse: Response };

// Pas de limite de cinq secondes ici : c'est la personne qui interrompt.
async function ouvrir(chemin: string, o: RequestInit): Promise<Ouverture> {
  try {
    const reponse = await fetch(BASE + chemin, o);
    return { statut: reponse.status, reponse };
  } catch (cause) {
    if (o.signal?.aborted) throw cause;
    throw new ErreurReseau('Le serveur est injoignable', { cause });
  }
}

// Les événements d'une route POST, au fil de leur arrivée.
export async function* suivre(
  chemin: string,
  signal: AbortSignal,
): AsyncGenerator<Bloc> {
  const options = { method: 'POST', signal };
  const { statut, reponse } = await avecAcces(ouvrir, chemin, options);
  if (statut >= 400) {
    throw new ErreurHttp(statut, await reponse.json().catch(() => null));
  }
  if (!reponse.body) throw new ErreurFormat('Le flux est absent');
  yield* lireBlocs(reponse.body);
}
