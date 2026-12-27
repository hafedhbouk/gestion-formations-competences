import { readFile } from 'node:fs/promises';
import { setTimeout as attendre } from 'node:timers/promises';
import type { ClientApi } from '../../etapes/chapitre-13/catalogue/src/client/client-api.ts';
import {
  ErreurDelai, ErreurHttp, ErreurReseau,
} from '../../etapes/chapitre-13/catalogue/src/client/erreurs.ts';
import {
  echec, type Resultat, succes,
} from '../../etapes/chapitre-13/catalogue/src/commun/resultat.ts';
import type {
  Formation,
} from '../../etapes/chapitre-13/catalogue/src/formations/formation.ts';
import { estFormation } from '../../etapes/chapitre-13/catalogue/src/formations/gardes.ts';
import type { Session } from '../../etapes/chapitre-13/catalogue/src/sessions/session.ts';

// Exercice 2
export type EchecImport =
  | 'fichier-absent'
  | 'json-invalide'
  | 'liste-attendue'
  | 'formation-invalide';

export async function importerCatalogue(
  chemin: string | URL,
): Promise<Resultat<Formation[], EchecImport>> {
  try {
    const valeur: unknown = JSON.parse(await readFile(chemin, 'utf8'));
    if (!Array.isArray(valeur)) return echec('liste-attendue');
    const formations = valeur.filter(estFormation);
    return formations.length === valeur.length
      ? succes(formations)
      : echec('formation-invalide');
  } catch (erreur) {
    if (erreur instanceof SyntaxError) return echec('json-invalide');
    if (
      erreur instanceof Error && 'code' in erreur && erreur.code === 'ENOENT'
    ) return echec('fichier-absent');
    throw erreur;
  }
}

// Exercice 3
export type SessionsLues = {
  sessions: Session[];
  manquantes: string[];
};

export async function lireToutesLesSessions(
  client: Pick<ClientApi, 'listerSessions'>,
  formationIds: readonly string[],
): Promise<SessionsLues> {
  const reponses = await Promise.allSettled(
    formationIds.map((id) => client.listerSessions(id)),
  );
  return {
    sessions: reponses.flatMap((r) => (
      r.status === 'fulfilled' ? r.value : []
    )),
    manquantes: formationIds.filter((_, i) => (
      reponses[i]?.status === 'rejected'
    )),
  };
}

// Exercice 4
function estPassagere(erreur: unknown): boolean {
  return erreur instanceof ErreurReseau
    || erreur instanceof ErreurDelai
    || (erreur instanceof ErreurHttp && erreur.statut === 503);
}

export async function reessayer<T>(
  operation: () => Promise<T>,
  { essais = 3, pause = 200 } = {},
): Promise<T> {
  for (let numero = 1; ; numero += 1) {
    try {
      return await operation();
    } catch (erreur) {
      if (numero >= essais || !estPassagere(erreur)) throw erreur;
      await attendre(pause * 2 ** (numero - 1));
    }
  }
}

// Exercice 5
export function creerRecherche<T>(
  chercher: (texte: string, signal: AbortSignal) => Promise<T>,
): (texte: string) => Promise<T | undefined> {
  let enCours: AbortController | undefined;
  return async (texte) => {
    enCours?.abort();
    const controleur = new AbortController();
    enCours = controleur;
    try {
      const resultat = await chercher(texte, controleur.signal);
      return controleur.signal.aborted ? undefined : resultat;
    } catch (erreur) {
      if (controleur.signal.aborted) return undefined;
      throw erreur;
    }
  };
}
