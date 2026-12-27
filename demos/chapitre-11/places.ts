type Session = { capacite: number; inscrits: number };

function placesRestantes(session: Session): number {
  return session.capacite - session.inscrits;
}

const formation = { titre: 'SQL', dureeHeures: 14 };
console.log(placesRestantes(formation));
