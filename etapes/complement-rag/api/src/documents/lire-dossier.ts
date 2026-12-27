import { readdirSync, readFileSync } from 'node:fs';
import { basename, join } from 'node:path';
import { decouper, type Rubrique } from './decouper.js';

export const lireDossier = (dossier: string): Rubrique[] =>
  readdirSync(dossier)
    .filter((fichier) => fichier.endsWith('.md'))
    .toSorted()
    .flatMap((fichier) => {
      const source = readFileSync(join(dossier, fichier), 'utf8');
      return decouper(basename(fichier, '.md'), source);
    });
