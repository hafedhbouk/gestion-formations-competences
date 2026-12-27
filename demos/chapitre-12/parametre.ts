class Service {
  constructor(private readonly nom: string) {}

  presenter(): string {
    return this.nom;
  }
}

console.log(new Service('inscriptions').presenter());
