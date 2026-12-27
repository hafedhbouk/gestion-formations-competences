import type { RequestHandler } from 'express';

export type Ecrire = (ligne: string) => void;

export function creerJournal(ecrire: Ecrire): RequestHandler {
  return (requete, reponse, next) => {
    const debut = performance.now();
    const { method, path } = requete;

    reponse.on('finish', () => {
      const duree = Math.round(performance.now() - debut);
      ecrire(`${method} ${path} ${reponse.statusCode} ${duree} ms`);
    });
    next();
  };
}
