export type Competence = { id: string; libelle: string; validee: boolean };

export type Action =
  | { type: 'ajouter'; id: string; libelle: string }
  | { type: 'basculer'; id: string }
  | { type: 'retirer'; id: string };

export function reduire(
  competences: readonly Competence[],
  action: Action,
): readonly Competence[] {
  switch (action.type) {
    case 'ajouter': {
      const libelle = action.libelle.trim();
      const connue = competences.some(
        (c) => c.libelle.toLowerCase() === libelle.toLowerCase(),
      );
      if (libelle === '' || connue) return competences;
      return [...competences, { id: action.id, libelle, validee: false }];
    }
    case 'basculer':
      return competences.map((c) =>
        c.id === action.id ? { ...c, validee: !c.validee } : c,
      );
    case 'retirer':
      return competences.filter((c) => c.id !== action.id || c.validee);
  }
}
