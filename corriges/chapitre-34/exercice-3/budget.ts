type Compte = { jour: string; jetons: number };

// Un budget de jetons par personne et par jour, en mémoire.
export class Budget {
  private readonly comptes = new Map<string, Compte>();

  private readonly parJour: number;
  private readonly aujourdhui: () => string;

  constructor(parJour: number, aujourdhui: () => string) {
    this.parJour = parJour;
    this.aujourdhui = aujourdhui;
  }

  reste(personneId: string): number {
    const compte = this.comptes.get(personneId);
    if (compte?.jour !== this.aujourdhui()) return this.parJour;
    return this.parJour - compte.jetons;
  }

  // Avant l'appel : réserver le pire cas. Faux, si le budget ne suffit pas.
  reserver(personneId: string, maximum: number): boolean {
    if (this.reste(personneId) < maximum) return false;
    this.ajouter(personneId, maximum);
    return true;
  }

  // Après l'appel : rendre ce qui n'a pas servi.
  regulariser(personneId: string, reserve: number, utilise: number): void {
    this.ajouter(personneId, utilise - reserve);
  }

  private ajouter(personneId: string, jetons: number) {
    const deja = this.parJour - this.reste(personneId);
    this.comptes.set(personneId, {
      jour: this.aujourdhui(),
      jetons: Math.max(0, deja + jetons),
    });
  }
}
