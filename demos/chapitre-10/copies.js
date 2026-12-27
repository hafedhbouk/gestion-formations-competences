const formation = {
  titre: 'SQL',
  sessions: [{ id: 's3', inscrits: 7 }],
};

const copie = { ...formation };
copie.titre = 'SQL avancé';
copie.sessions[0].inscrits = 8;
console.log(formation.titre, formation.sessions[0].inscrits);

const suivante = {
  ...formation,
  sessions: formation.sessions.map((session) => (
    session.id === 's3' ? { ...session, inscrits: 9 } : session
  )),
};
console.log(formation.sessions[0].inscrits, suivante.sessions[0].inscrits);

const profonde = structuredClone(formation);
profonde.sessions[0].inscrits = 0;
console.log(formation.sessions[0].inscrits);

const dates = ['2027-06-07', '2027-04-12'];
const triees = dates.toSorted();
console.log(dates[0], triees[0]);
dates.sort();
console.log(dates[0]);

console.log([14, 7, 21].toSorted());
console.log([14, 7, 21].toSorted((a, b) => a - b));
console.log({ a: 1 } === { a: 1 }, [] === []);

const fige = Object.freeze({ capacite: 12 });
try {
  fige.capacite = 13;
} catch (erreur) {
  console.log(erreur.name);
}
