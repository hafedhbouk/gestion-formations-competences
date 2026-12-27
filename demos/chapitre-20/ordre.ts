import type { AddressInfo } from 'node:net';
import express, { type RequestHandler } from 'express';

const noter =
  (nom: string): RequestHandler =>
  (_requete, reponse, next) => {
    console.log(`  ${nom}, aller`);
    reponse.on('finish', () => console.log(`  ${nom}, réponse partie`));
    next();
  };

const application = express();
application.use(noter('A'));
application.use(noter('B'));
application.get('/formations', (_requete, reponse) => {
  console.log('  route');
  reponse.json([]);
});
application.use(noter('C, déclaré après la route'));
application.use((_requete, reponse) => {
  reponse.status(404).json({ message: 'Adresse inconnue' });
});

const serveur = application.listen(0, async () => {
  const { port } = serveur.address() as AddressInfo;
  for (const chemin of ['/formations', '/cuisine']) {
    console.log(`GET ${chemin}`);
    await fetch(`http://localhost:${port}${chemin}`);
  }
  serveur.close();
});
