function lireCapacite(texte: string): number {
  const valeur = Number(texte);
  if (!Number.isInteger(valeur) || valeur < 1) {
    throw new RangeError(`Capacité refusée : ${texte}`);
  }
  return valeur;
}

for (const texte of ['12', 'douze']) {
  try {
    console.log(lireCapacite(texte));
  } catch (erreur) {
    if (!(erreur instanceof RangeError)) throw erreur;
    console.log(erreur.message);
  } finally {
    console.log(`fin de la lecture de ${texte}`);
  }
}
