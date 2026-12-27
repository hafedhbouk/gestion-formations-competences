import type { RequestHandler } from 'express';

// À déclarer avant le journal et les routes.
export const numeroter: RequestHandler = (_requete, reponse, next) => {
  const numero = crypto.randomUUID();
  reponse.locals['numero'] = numero;
  reponse.set('X-Request-Id', numero);
  next();
};
