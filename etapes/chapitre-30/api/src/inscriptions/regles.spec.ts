import { type Situation, verifierInscription } from './regles.js';

const ouverte: Situation = {
  debut: '2027-06-07',
  capacite: 2,
  inscrits: 1,
  dejaInscrit: false,
};

it('laisse passer la dernière place, la veille du début', () => {
  expect(() => verifierInscription(ouverte, '2027-06-06')).not.toThrow();
});

it.each([
  ['R1', { inscrits: 2 }, '2027-06-06', 'session-complete'],
  ['R2', { dejaInscrit: true }, '2027-06-06', 'deja-inscrit'],
  ['R3', {}, '2027-06-07', 'session-commencee'],
])('applique la règle %s', (_regle, ecart, jour, motif) => {
  expect(() => verifierInscription({ ...ouverte, ...ecart }, jour)).toThrow(
    expect.objectContaining({ motif }),
  );
});
