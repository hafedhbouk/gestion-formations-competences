import { beforeEach, describe, expect, it } from 'vitest';
import type { Session } from '../sessions/session.ts';
import type { Inscription } from './inscription.ts';
import { deciderInscription, placesRestantes } from './regles.ts';

const session: Session = {
  id: 's1',
  formationId: 'f1',
  debut: '2027-04-12',
  fin: '2027-04-13',
  capacite: 2,
};

const active = (apprenantId: string): Inscription => ({
  id: `i-${apprenantId}`,
  sessionId: 's1',
  apprenantId,
  statut: 'active',
});

const annulee = (apprenantId: string): Inscription => ({
  ...active(apprenantId),
  statut: 'annulee',
  annuleeLe: '2027-03-20',
});

describe('deciderInscription', () => {
  it('accepte une demande quand il reste une place', () => {
    const inscriptions = [active('a1')];

    const decision = deciderInscription(
      session,
      inscriptions,
      'a2',
      '2027-04-01',
    );

    expect(decision).toEqual({ acceptee: true });
  });

  it('refuse une session complète', () => {
    const inscriptions = [active('a1'), active('a2')];
    expect(
      deciderInscription(session, inscriptions, 'a3', '2027-04-01'),
    ).toEqual({ acceptee: false, motif: 'session-complete' });
  });

  it('annonce « déjà inscrit » même si la session est complète', () => {
    const inscriptions = [active('a1'), active('a2')];
    expect(
      deciderInscription(session, inscriptions, 'a1', '2027-04-01'),
    ).toEqual({ acceptee: false, motif: 'deja-inscrit' });
  });

  it('permet de se réinscrire après une annulation', () => {
    expect(
      deciderInscription(session, [annulee('a1')], 'a1', '2027-04-01'),
    ).toEqual({ acceptee: true });
  });

  it.each([
    { jour: '2027-04-11', acceptee: true },
    { jour: '2027-04-12', acceptee: false },
    { jour: '2027-04-13', acceptee: false },
  ])('le $jour, acceptée : $acceptee', ({ jour, acceptee }) => {
    const decision = deciderInscription(session, [], 'a1', jour);
    expect(decision.acceptee).toBe(acceptee);
  });
});

describe('placesRestantes', () => {
  let inscriptions: Inscription[];

  beforeEach(() => {
    inscriptions = [active('a1'), annulee('a2')];
  });

  it('ne compte pas les inscriptions annulées', () => {
    expect(placesRestantes(session, inscriptions)).toBe(1);
  });

  it('ignore les autres sessions', () => {
    inscriptions.push({ ...active('a3'), sessionId: 's2' });
    expect(placesRestantes(session, inscriptions)).toBe(1);
  });
});
