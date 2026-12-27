import { lireAcces, renouveler } from './acces.ts';
import { appeler, enJson, type Reponse } from './appeler.ts';

export { verifier } from './appeler.ts';

function appelerAvec(
  jeton: string | undefined,
  chemin: string,
  o: RequestInit,
) {
  const headers = new Headers(o.headers);
  if (jeton) headers.set('Authorization', `Bearer ${jeton}`);
  return appeler(chemin, { ...o, headers });
}

export async function demander(
  chemin: string,
  options: RequestInit = {},
): Promise<Reponse> {
  const jeton = lireAcces()?.jeton;
  const reponse = await appelerAvec(jeton, chemin, options);
  if (reponse.statut !== 401 || !jeton) return reponse;

  // Le jeton a expiré. Une autre requête l'a peut-être déjà remplacé.
  if (lireAcces()?.jeton === jeton) await renouveler();
  const nouveau = lireAcces()?.jeton;
  return nouveau ? appelerAvec(nouveau, chemin, options) : reponse;
}

export const envoyerJson = (
  chemin: string,
  valeur: unknown,
  methode = 'POST',
) => demander(chemin, enJson(methode, valeur));
