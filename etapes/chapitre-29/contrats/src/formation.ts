import * as z from 'zod';

export const schemaDomaine = z.enum(
  ['conception', 'developpement', 'donnees', 'reseaux'],
  'Choisissez un domaine.',
);

// Ce que le client envoie : bornes précises, champ imprévu refusé.
export const schemaNouvelleFormation = z
  .strictObject({
    titre: z
      .string()
      .trim()
      .min(3, 'Trois caractères au moins.')
      .max(80, '80 caractères au plus.'),
    domaine: schemaDomaine,
    dureeHeures: z
      .number('Indiquez un nombre.')
      .int('Indiquez un nombre entier.')
      .min(1, 'Prévoyez au moins une heure.')
      .max(200, '200 heures au plus.'),
    presentation: z
      .string()
      .trim()
      .min(1, 'Présentez la formation.')
      .max(500, '500 caractères au plus.'),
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
