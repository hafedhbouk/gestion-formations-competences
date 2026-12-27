import { z } from 'zod';
import { Refus } from '../commun/refus.js';

export const schemaDomaine = z.enum([
  'conception',
  'developpement',
  'donnees',
  'reseaux',
]);

// Ce que le client envoie : bornes précises, champ imprévu refusé.
export const schemaNouvelleFormation = z
  .strictObject({
    titre: z.string().trim().min(3).max(80),
    domaine: schemaDomaine,
    dureeHeures: z.number().int().min(1).max(200),
    presentation: z.string().trim().min(1).max(500),
  })
  .meta({
    example: {
      titre: 'Versionner un projet avec Git',
      domaine: 'developpement',
      dureeHeures: 7,
      presentation: "Enregistrer, fusionner et relire un travail d'équipe.",
    },
  });

// Ce que l'API renvoie : champ imprévu retiré.
export const schemaFormation = z.object({
  id: z.string(),
  titre: z.string(),
  domaine: schemaDomaine,
  dureeHeures: z.number(),
  presentation: z.string(),
});

export const schemaFiltres = z.strictObject({
  domaine: schemaDomaine.optional(),
  apres: z.string().optional(),
  limite: z.coerce.number().int().min(1).max(100).default(50),
});

export type Domaine = z.infer<typeof schemaDomaine>;
export type Formation = z.infer<typeof schemaFormation>;
export type NouvelleFormation = z.infer<typeof schemaNouvelleFormation>;
export type Filtres = z.infer<typeof schemaFiltres>;

export const titreDejaUtilise = () =>
  new Refus('titre-deja-utilise', 'Une formation porte ce titre.');
