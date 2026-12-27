export type Suivies = readonly string[];

export type Action =
  | { type: 'basculer'; formationId: string }
  | { type: 'remplacer'; suivies: Suivies };

export function reduire(suivies: Suivies, action: Action): Suivies {
  switch (action.type) {
    case 'basculer':
      return suivies.includes(action.formationId)
        ? suivies.filter((id) => id !== action.formationId)
        : [...suivies, action.formationId];
    case 'remplacer':
      return action.suivies;
  }
}
