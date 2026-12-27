import { echec, type Resultat, succes } from '../commun/resultat.ts';
import type { Formation } from '../formations/formation.ts';
import { estFormation } from '../formations/gardes.ts';
import { estInscription } from '../inscriptions/gardes.ts';
import type { Inscription } from '../inscriptions/inscription.ts';
import type { Session } from '../sessions/session.ts';
import { estSession } from '../sessions/gardes.ts';
import {
  ErreurDelai,
  ErreurFormat,
  ErreurHttp,
  ErreurReseau,
} from './erreurs.ts';
import { estRefus, type RefusApi } from './refus.ts';

type Garde<T> = (valeur: unknown) => valeur is T;

function exiger<T>(valeur: unknown, garde: Garde<T>): T {
  if (!garde(valeur)) throw new ErreurFormat('Réponse inattendue');
  return valeur;
}

function exigerListe<T>(valeur: unknown, garde: Garde<T>): T[] {
  if (!Array.isArray(valeur)) throw new ErreurFormat('Liste attendue');
  return valeur.map((element) => exiger(element, garde));
}

async function lireJson(reponse: Response): Promise<unknown> {
  try {
    return await reponse.json();
  } catch (cause) {
    if (cause instanceof SyntaxError) {
      throw new ErreurFormat('Le corps n’est pas du JSON', { cause });
    }
    if (cause instanceof TypeError) {
      throw new ErreurReseau('La réponse est incomplète', { cause });
    }
    throw cause;
  }
}

export class ClientApi {
  readonly #base: string;
  readonly #delai: number;

  constructor(base: string, delai = 5_000) {
    this.#base = base;
    this.#delai = delai;
  }

  async #demander<T>(
    chemin: string,
    options: RequestInit,
    lire: (reponse: Response) => Promise<T>,
  ): Promise<T> {
    const limite = AbortSignal.timeout(this.#delai);
    const signal = options.signal
      ? AbortSignal.any([options.signal, limite])
      : limite;
    let reponse: Response | undefined;
    try {
      reponse = await fetch(this.#base + chemin, {
        ...options,
        signal,
      });
      return await lire(reponse);
    } catch (cause) {
      if (limite.aborted && signal.reason === limite.reason) {
        throw new ErreurDelai('Le serveur tarde à répondre', { cause });
      }
      if (reponse === undefined && cause instanceof TypeError) {
        throw new ErreurReseau('Le serveur est injoignable', { cause });
      }
      throw cause;
    }
  }

  async #lireListe<T>(
    chemin: string,
    garde: Garde<T>,
    signal?: AbortSignal,
  ): Promise<T[]> {
    return this.#demander(chemin, signal ? { signal } : {}, async (r) => {
      if (!r.ok) throw new ErreurHttp(r.status);
      return exigerListe(await lireJson(r), garde);
    });
  }

  listerFormations(signal?: AbortSignal): Promise<Formation[]> {
    return this.#lireListe('/formations', estFormation, signal);
  }

  listerSessions(
    formationId: string,
    signal?: AbortSignal,
  ): Promise<Session[]> {
    const id = encodeURIComponent(formationId);
    return this.#lireListe(`/formations/${id}/sessions`, estSession, signal);
  }

  inscrire(
    sessionId: string,
    apprenantId: string,
  ): Promise<Resultat<Inscription, RefusApi>> {
    const chemin = `/sessions/${encodeURIComponent(sessionId)}/inscriptions`;
    const options = {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ apprenantId }),
    };
    return this.#demander(chemin, options, async (r) => {
      if (r.ok) return succes(exiger(await lireJson(r), estInscription));
      if (r.status !== 404 && r.status !== 409) {
        throw new ErreurHttp(r.status);
      }
      const { motif } = exiger(await lireJson(r), estRefus);
      return echec(motif);
    });
  }
}
