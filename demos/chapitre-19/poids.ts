import { build } from 'vite';

// Poids de chaque bibliothèque dans l'interface, avant minification.
const poids = new Map<string, number>();

await build({
  root: '../../etapes/chapitre-19/interface',
  logLevel: 'error',
  build: { write: false },
  plugins: [
    {
      name: 'poids',
      generateBundle(_options, fichiers) {
        for (const fichier of Object.values(fichiers)) {
          if (fichier.type !== 'chunk') continue;
          for (const [id, module] of Object.entries(fichier.modules)) {
            const paquet = /node_modules\/((?:@[^/]+\/)?[^/]+)/.exec(id)?.[1];
            const nom = paquet ?? 'notre code';
            poids.set(nom, (poids.get(nom) ?? 0) + module.renderedLength);
          }
        }
      },
    },
  ],
});

console.table(
  [...poids]
    .toSorted((a, b) => b[1] - a[1])
    .map(([nom, octets]) => ({ nom, ko: Math.round(octets / 1000) })),
);
