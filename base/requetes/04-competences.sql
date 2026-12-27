-- US8 : la progression d'une apprenante.
SELECT c.libelle, a.validee_le, u.nom AS validee_par
FROM competence AS c
LEFT JOIN competence_acquise AS a
  ON a.competence_id = c.id AND a.apprenant_id = 'a1'
LEFT JOIN utilisateur AS u ON u.id = a.formateur_id
ORDER BY a.validee_le NULLS LAST, c.libelle COLLATE "fr-x-icu";
