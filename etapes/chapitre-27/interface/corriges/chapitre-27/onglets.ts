import { changerAcces, lireAcces, suivreAcces } from '../../src/api/acces.ts';

// Exercice 4. Un départ dans un onglet vaut pour tous les autres.
const canal = new BroadcastChannel('connexion');
let presente = false;

suivreAcces(() => {
  const avant = presente;
  presente = Boolean(lireAcces());
  if (avant && !presente) canal.postMessage('depart');
});

canal.addEventListener('message', () => {
  if (presente) changerAcces(null);
});
