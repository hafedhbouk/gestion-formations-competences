type Acces = () => string;

const enSalle = (salle: string): Acces => () => `salle ${salle}`;
const aDistance: Acces = () => 'lien envoyé la veille';

function annoncer(titre: string, acces: readonly Acces[]): string {
  return `${titre} : ${acces.map((decrire) => decrire()).join(' ou ')}`;
}

console.log(annoncer('SQL', [enSalle('B12')]));
console.log(annoncer('React', [enSalle('B12'), aDistance]));
