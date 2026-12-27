import * as z from 'zod';

const sansTrim = z.string().min(1);
console.log('Espace sans trim :', sansTrim.safeParse(' ').success);

const sansChemin = z
  .object({ debut: z.string(), fin: z.string() })
  .refine(({ debut, fin }) => fin >= debut, 'La fin précède le début.');
const { error } = sansChemin.safeParse({ debut: '2', fin: '1' });
console.log('refine sans path :', error && z.flattenError(error));

const donnees = new FormData();
donnees.append('competences', 'c1');
donnees.append('competences', 'c3');
console.log('fromEntries :', Object.fromEntries(donnees));
console.log('getAll :', donnees.getAll('competences'));
