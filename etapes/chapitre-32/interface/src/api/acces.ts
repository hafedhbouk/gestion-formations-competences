import {
  type Acces,
  type Identifiants,
  schemaAcces,
} from '@centre/contrats/compte';
import * as z from 'zod';
import { appeler, enJson, verifier } from './appeler.ts';

// undefined : pas encore demandé. null : personne n'est connecté.
let acces: Acces | null | undefined;
const abonnes = new Set<() => void>();

export const lireAcces = () => acces;

export function changerAcces(suivant: Acces | null): void {
  acces = suivant;
  for (const prevenir of abonnes) prevenir();
}

export function suivreAcces(prevenir: () => void): () => void {
  abonnes.add(prevenir);
  return () => abonnes.delete(prevenir);
}

// Le cookie est commun à tous les onglets : un seul s'en sert à la fois.
const aMonTour = <T>(agir: () => Promise<T>): Promise<T> =>
  navigator.locks.request('connexion', agir);

export const seConnecter = (identifiants: Identifiants) =>
  aMonTour(async () => {
    const reponse = await appeler('/connexion', enJson('POST', identifiants));
    changerAcces(verifier(reponse, schemaAcces));
  });

export const seDeconnecter = () =>
  aMonTour(async () => {
    verifier(await appeler('/connexion', { method: 'DELETE' }), z.null());
    changerAcces(null);
  });

let renouvellement: Promise<void> | undefined;

// Dix requêtes refusées ensemble attendent le même renouvellement.
export function renouveler(): Promise<void> {
  renouvellement ??= aMonTour(async () => {
    const chemin = '/connexion/renouvellement';
    const reponse = await appeler(chemin, { method: 'POST', keepalive: true });
    const refuse = reponse.statut === 401;
    changerAcces(refuse ? null : verifier(reponse, schemaAcces));
  }).finally(() => {
    renouvellement = undefined;
  });
  return renouvellement;
}
