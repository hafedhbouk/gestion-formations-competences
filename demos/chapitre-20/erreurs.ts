import type { AddressInfo } from 'node:net';
import { setTimeout as attendre } from 'node:timers/promises';
import express, { type ErrorRequestHandler } from 'express';

const application = express();

application.get('/directe', () => {
  throw new Error('directe');
});

application.get('/attendue', async () => {
  await attendre(10);
  throw new Error('attendue');
});

application.get('/detachee', (_requete, reponse) => {
  // La promesse n'est ni attendue, ni renvoyée.
  void attendre(10).then(() => {
    throw new Error('détachée');
  });
  reponse.json('fini');
});

const traiter: ErrorRequestHandler = (erreur, _requete, reponse, _next) => {
  console.log(`  reçue par Express : ${erreur.message}`);
  reponse.status(500).json({ message: 'Erreur interne' });
};
application.use(traiter);

const serveur = application.listen(0, async () => {
  const { port } = serveur.address() as AddressInfo;
  for (const route of ['directe', 'attendue', 'detachee']) {
    const { status } = await fetch(`http://localhost:${port}/${route}`);
    console.log(`${route} : ${status}`);
  }
  await attendre(100);
  console.log('Cette ligne ne sera jamais écrite.');
});
