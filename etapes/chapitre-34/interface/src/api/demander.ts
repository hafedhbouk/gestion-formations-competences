import { lireAcces, renouveler } from './acces.ts';
import { appeler, enJson, type Reponse } from './appeler.ts';

export { verifier } from './appeler.ts';

function signer(jeton: string | undefined, options: RequestInit) {
  const headers = new Headers(options.headers);
  if (jeton) headers.set('Authorization', `Bearer ${jeton}`);
  return { ...options, headers };
}

type Envoi<R> = (chemin: string, options: RequestInit) => Promise<R>;

// `envoyer` décide de la façon de lire la réponse : JSON ou flux.
export async function avecAcces<R extends { statut: number }>(
  envoyer: Envoi<R>,
  chemin: string,
  options: RequestInit,
): Promise<R> {
  const jeton = lireAcces()?.jeton;
  const reponse = await envoyer(chemin, signer(jeton, options));
  if (reponse.statut !== 401 || !jeton) return reponse;

  // Le jeton a expiré. Une autre requête l'a peut-être déjà remplacé.
  if (lireAcces()?.jeton === jeton) await renouveler();
  const nouveau = lireAcces()?.jeton;
  return nouveau ? envoyer(chemin, signer(nouveau, options)) : reponse;
}

export const demander = (
  chemin: string,
  options: RequestInit = {},
): Promise<Reponse> => avecAcces(appeler, chemin, options);

export const envoyerJson = (
  chemin: string,
  valeur: unknown,
  methode = 'POST',
) => demander(chemin, enJson(methode, valeur));
