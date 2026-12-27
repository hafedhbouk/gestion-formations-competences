import type { AddressInfo } from 'node:net';
import { setTimeout as attendre } from 'node:timers/promises';
import express from 'express';

const application = express();
application.get('/lente', async (_requete, reponse) => {
  await attendre(1_000);
  reponse.json('réponse complète');
});

const serveur = application.listen(0, async () => {
  const { port } = serveur.address() as AddressInfo;
  const adresse = `http://localhost:${port}/lente`;

  const enCours = fetch(adresse).then((r) => r.json());
  await attendre(200);

  serveur.close(() => console.log('Serveur arrêté'));

  await fetch(adresse).catch(() => console.log('Nouvelle demande : refusée'));
  console.log('Demande en cours :', await enCours.catch(() => 'interrompue'));
});
