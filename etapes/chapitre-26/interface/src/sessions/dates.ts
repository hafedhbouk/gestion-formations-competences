const FORMAT = new Intl.DateTimeFormat('fr-FR', {
  dateStyle: 'long',
  timeZone: 'UTC',
});

export const formaterJour = (jour: string) =>
  FORMAT.format(new Date(jour)).replace(/^1 /, '1er ');

export function compterJours(debut: string, fin: string): number | undefined {
  const jours = (Date.parse(fin) - Date.parse(debut)) / 86_400_000 + 1;
  return jours >= 1 ? jours : undefined;
}

// Le format suédois écrit la date locale sous la forme AAAA-MM-JJ.
export const aujourdHui = () => new Date().toLocaleDateString('sv-SE');
