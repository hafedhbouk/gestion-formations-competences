const REMPLACEMENTS: [RegExp, string][] = [
  [/[\w.+-]+@[\w-]+(?:\.[\w-]+)+/g, '[COURRIEL]'],
  [/(?:\+|00)?216[ .-]?\d{2}[ .-]?\d{3}[ .-]?\d{3}/g, '[TELEPHONE]'],
  [/\beyJ[\w-]+\.[\w-]+\.[\w-]+/g, '[JETON]'],
  [/\b(?:\d{1,3}\.){3}\d{1,3}\b/g, '[ADRESSE_IP]'],
];

export function masquer(texte: string): string {
  return REMPLACEMENTS.reduce(
    (resultat, [motif, marque]) => resultat.replace(motif, marque),
    texte,
  );
}
