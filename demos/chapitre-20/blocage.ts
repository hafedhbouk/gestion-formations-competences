import type { AddressInfo } from 'node:net';
import { setTimeout as attendre } from 'node:timers/promises';
import express from 'express';

const application = express();

// Une attente : Node.js s'occupe des autres requêtes.
application.get('/attente', async (_requete, reponse) => {
  await attendre(500);
  reponse.json('fini');
});

// Un calcul : rien d'autre ne peut avancer.
application.get('/calcul', (_requete, reponse) => {
  const fin = performance.now() + 500;
  while (performance.now() < fin);
  reponse.json('fini');
});

const serveur = application.listen(0, async () => {
  const { port } = serveur.address() as AddressInfo;
  for (const route of ['attente', 'calcul']) {
    const debut = performance.now();
    await Promise.all(
      Array.from({ length: 5 }, () =>
        fetch(`http://localhost:${port}/${route}`),
      ),
    );
    const duree = Math.round(performance.now() - debut);
    console.log(`5 requêtes, ${route} : ${duree} ms`);
  }
  serveur.close();
});
