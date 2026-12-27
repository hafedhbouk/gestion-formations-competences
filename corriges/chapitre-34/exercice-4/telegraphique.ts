const LIENS = `un une des le la les l d du de ses son sa leur leurs à au aux
  avec en dans pour sur et chaque plusieurs sans par sous`.split(/\s+/);

// « Enregistrer modifications » : un verbe, puis un nom sans article.
export function estTelegraphique(libelle: string): boolean {
  const [, second = ""] = libelle.toLowerCase().split(/[ '’]/);
  return !LIENS.includes(second);
}
