import * as z from 'zod';

const schemaDomaine = z.enum([
  'conception',
  'developpement',
  'donnees',
  'reseaux',
]);

export const schemaFormation = z.object({
  id: z.string(),
  titre: z.string(),
  domaine: schemaDomaine,
  dureeHeures: z.number(),
  presentation: z.string(),
});

export type Domaine = z.infer<typeof schemaDomaine>;
export type Formation = z.infer<typeof schemaFormation>;

export const LIBELLES: Record<Domaine, string> = {
  conception: 'conception',
  developpement: 'développement',
  donnees: 'données',
  reseaux: 'réseaux',
};

export function estDomaine(valeur: string): valeur is Domaine {
  return Object.hasOwn(LIBELLES, valeur);
}
