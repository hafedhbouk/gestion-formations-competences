class Compteur {
  private souple = 1;
  #strict = 2;

  lire(): number {
    return this.souple + this.#strict;
  }
}

const compteur = new Compteur();
console.log(compteur.lire(), Object.keys(compteur));
