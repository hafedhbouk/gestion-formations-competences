import { setTimeout as attendre } from 'node:timers/promises';

async function lire(nom: string, duree: number): Promise<string> {
  await attendre(duree);
  return nom;
}

const debut = performance.now();
const ecoule = (): number => Math.round(performance.now() - debut);

await lire('formations', 200);
await lire('sessions', 200);
console.log(`à la suite : ${ecoule()} ms`);

const milieu = ecoule();
await Promise.all([lire('formations', 200), lire('sessions', 200)]);
console.log(`ensemble : ${ecoule() - milieu} ms`);
