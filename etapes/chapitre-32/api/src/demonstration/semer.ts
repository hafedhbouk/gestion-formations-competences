import 'dotenv/config';
import { horlogeSysteme } from '../commun/horloge.js';
import { schemaEnvironnement } from '../configuration/environnement.js';
import { creerClient } from '../prisma/client.js';
import { charger } from './charger.js';
import { vider } from './vider.js';

if (process.env['NODE_ENV'] === 'production') {
  throw new Error('Pas de données de démonstration en production.');
}
const { DATABASE_URL } = schemaEnvironnement.parse(process.env);
const base = creerClient(DATABASE_URL);
try {
  if (process.argv.includes('--vider')) {
    if (!/_(essais|parcours)$/.test(new URL(DATABASE_URL).pathname)) {
      throw new Error('--vider est réservé aux bases _essais et _parcours.');
    }
    await vider(base);
  }
  await charger(base, horlogeSysteme());
  console.log('Données de démonstration chargées.');
} finally {
  await base.close();
}
