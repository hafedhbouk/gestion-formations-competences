import {
  type Situation,
  verifierAttente,
  verifierInscription,
} from './regles.js';

const ouverte: Situation = {
  debut: '2027-06-07',
  capacite: 2,
  inscrits: 1,
};

it('laisse passer la dernière place, la veille du début', () => {
  expect(() => verifierInscription(ouverte, '2027-06-06')).not.toThrow();
});

it.each([
  ['R1', { inscrits: 2 }, '2027-06-06', 'session-complete'],
  ['R2', { statut: 'active' }, '2027-06-06', 'deja-inscrit'],
  ['R3', {}, '2027-06-07', 'session-commencee'],
] as const)('applique la règle %s', (_regle, ecart, jour, motif) => {
  expect(() => verifierInscription({ ...ouverte, ...ecart }, jour)).toThrow(
    expect.objectContaining({ motif }),
  );
});

it('laisse attendre pour une session complète', () => {
  const complete = { ...ouverte, inscrits: 2 };
  expect(() => verifierAttente(complete, '2027-06-06')).not.toThrow();
});

it.each([
  ['il reste une place', {}, '2027-06-06', 'places-disponibles'],
  ['la session commence', { inscrits: 2 }, '2027-06-07', 'session-commencee'],
  [
    'déjà en attente',
    { statut: 'en_attente' },
    '2027-06-06',
    'deja-en-attente',
  ],
] as const)('refuse d’attendre : %s (R6)', (_cas, ecart, jour, motif) => {
  expect(() => verifierAttente({ ...ouverte, ...ecart }, jour)).toThrow(
    expect.objectContaining({ motif }),
  );
});
