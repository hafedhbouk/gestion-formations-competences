export function creerFiltre(domaine) {
  return (formation) => formation.domaine === domaine;
}

const enDonnees = creerFiltre('données');
console.log(enDonnees({ domaine: 'données' }));
console.log(enDonnees({ domaine: 'conception' }));

export function creerCompteur() {
  let total = 0;
  return () => {
    total += 1;
    return total;
  };
}

const compterA = creerCompteur();
const compterB = creerCompteur();
compterA();
compterA();
console.log(compterA(), compterB());

let jour = '2027-04-01';
const afficherPlusTard = () => console.log(jour);
jour = '2027-05-01';
afficherPlusTard();
