import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type { Inscription } from '../../etapes/chapitre-14/catalogue/src/inscriptions/inscription.ts';
import { deciderInscription } from '../../etapes/chapitre-14/catalogue/src/inscriptions/regles.ts';
import { peutSInscrire } from './reponse.ts';

type Demande = { capacite: number; existantes: Inscription[]; qui: string };

const DEBUT = '2027-04-12';

const reponse = ({ capacite, existantes, qui }: Demande): boolean =>
  peutSInscrire({ dateDebut: DEBUT, capacite, inscriptions: existantes }, qui);

const projet = ({ capacite, existantes, qui }: Demande): boolean =>
  deciderInscription(
    { id: 's1', formationId: 'f1', debut: DEBUT, fin: DEBUT, capacite },
    existantes,
    qui,
    Temporal.Now.plainDateISO().toString(),
  ).acceptee;

const active = (qui: string): Inscription => ({
  id: qui,
  sessionId: 's1',
  apprenantId: qui,
  statut: 'active',
});
const annulee = (qui: string): Inscription => ({
  ...active(qui),
  statut: 'annulee',
  annuleeLe: '2027-03-20',
});

describe.each([
  { version: 'réponse', decider: reponse },
  { version: 'projet', decider: projet },
])('$version', ({ decider }) => {
  beforeEach(() => vi.useFakeTimers({ now: new Date(2027, 3, 1, 10) }));
  afterEach(() => vi.useRealTimers());

  it.each([
    ['une place reste libre', [active('a1')], true],
    ['la session est complète', [active('a1'), active('a3')], false],
    ['la personne est inscrite', [active('a2')], false],
    ['une annulation a libéré la place', [active('a1'), annulee('a3')], true],
    ['la personne revient après avoir annulé', [annulee('a2')], true],
  ])('%s', (_, existantes, attendu) => {
    expect(decider({ capacite: 2, existantes, qui: 'a2' })).toBe(attendu);
  });

  it.each([
    ['la veille à 23 h 30', new Date(2027, 3, 11, 23, 30), true],
    ['le jour même à 0 h 30', new Date(2027, 3, 12, 0, 30), false],
  ])('%s', (_, maintenant, attendu) => {
    vi.setSystemTime(maintenant);
    expect(decider({ capacite: 2, existantes: [], qui: 'a2' })).toBe(attendu);
  });
});
