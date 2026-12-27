// Exercice 3 : une date impossible est refusée, comme une période inversée.
const MOIS = [
  ['janvier', 31],
  ['février', 29],
  ['mars', 31],
  ['avril', 30],
  ['mai', 31],
  ['juin', 30],
  ['juillet', 31],
  ['août', 31],
  ['septembre', 30],
  ['octobre', 31],
  ['novembre', 30],
  ['décembre', 31],
] as const;

function lire(texte: string) {
  const [annee, rang, jour] = texte.split('-').map(Number);
  const mois = MOIS[rang! - 1];
  const bissextile =
    annee! % 4 === 0 && (annee! % 100 !== 0 || annee! % 400 === 0);
  const dernier = rang === 2 && !bissextile ? 28 : mois?.[1];
  if (!mois || !dernier || !(jour! >= 1 && jour! <= dernier))
    throw new RangeError(`Date impossible : ${texte}`);
  return { annee: annee!, mois: mois[0], jour: jour === 1 ? '1er' : `${jour}` };
}

export function libellerPeriode(debut: string, fin: string): string {
  const [d, f] = [lire(debut), lire(fin)];
  if (fin < debut) throw new RangeError('La fin précède le début.');
  const complet = `${f.jour} ${f.mois} ${f.annee}`;
  if (debut === fin) return `le ${complet}`;
  if (d.annee !== f.annee)
    return `du ${d.jour} ${d.mois} ${d.annee} au ${complet}`;
  if (d.mois !== f.mois) return `du ${d.jour} ${d.mois} au ${complet}`;
  return `du ${d.jour} au ${complet}`;
}
