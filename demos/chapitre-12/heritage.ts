abstract class Seance {
  readonly titre: string;

  constructor(titre: string) {
    this.titre = titre;
  }

  abstract acces(): string;

  annoncer(): string {
    return `${this.titre} : ${this.acces()}`;
  }
}

class SeanceEnSalle extends Seance {
  readonly salle: string;

  constructor(titre: string, salle: string) {
    super(titre);
    this.salle = salle;
  }

  acces(): string {
    return `salle ${this.salle}`;
  }
}

class SeanceADistance extends Seance {
  acces(): string {
    return 'lien envoyé la veille';
  }
}

const seances: Seance[] = [
  new SeanceEnSalle('SQL', 'B12'),
  new SeanceADistance('Git'),
];
for (const seance of seances) console.log(seance.annoncer());
