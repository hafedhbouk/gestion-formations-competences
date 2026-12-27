class ReservePlaces {
  readonly capacite: number;
  #occupees = 0;

  constructor(capacite: number) {
    if (!Number.isInteger(capacite) || capacite < 1) {
      throw new RangeError('La capacité doit être un entier positif.');
    }
    this.capacite = capacite;
  }

  get restantes(): number {
    return this.capacite - this.#occupees;
  }

  occuper(): boolean {
    if (this.restantes === 0) return false;
    this.#occupees += 1;
    return true;
  }
}

const matin = new ReservePlaces(2);
const soir = new ReservePlaces(1);
matin.occuper();
console.log(matin.restantes, soir.restantes);
console.log(soir.occuper(), soir.occuper(), soir.restantes);
