import { beforeEach, describe, expect, it, vi } from 'vitest';
import { DepotMemoire } from '../commun/depot-memoire.ts';
import type { Session } from '../sessions/session.ts';
import { DepotInscriptionsMemoire } from './depot-inscriptions-memoire.ts';
import type { Notificateur } from './notificateur.ts';
import { ServiceInscriptions } from './service-inscriptions.ts';

const session: Session = {
  id: 's1',
  formationId: 'f1',
  debut: '2027-04-12',
  fin: '2027-04-13',
  capacite: 1,
};

describe('ServiceInscriptions', () => {
  let jour: string;
  let depot: DepotInscriptionsMemoire;
  const confirmer = vi.fn<Notificateur['confirmer']>();
  let service: ServiceInscriptions;

  beforeEach(() => {
    jour = '2027-04-01';
    depot = new DepotInscriptionsMemoire();
    confirmer.mockReset().mockResolvedValue(undefined);
    service = new ServiceInscriptions(
      new DepotMemoire([session]),
      depot,
      { confirmer },
      () => jour,
    );
  });

  it('enregistre l’inscription et prévient la personne', async () => {
    const resultat = await service.inscrire('s1', 'a1');

    expect(resultat.ok).toBe(true);
    expect(await depot.lister()).toHaveLength(1);
    expect(confirmer).toHaveBeenCalledOnce();
  });

  it('ne prévient personne en cas de refus', async () => {
    await service.inscrire('s1', 'a1');
    confirmer.mockClear();

    const resultat = await service.inscrire('s1', 'a2');

    expect(resultat).toEqual({ ok: false, erreur: 'session-complete' });
    expect(confirmer).not.toHaveBeenCalled();
  });

  it('refuse une session inconnue', async () => {
    expect(await service.inscrire('absente', 'a1')).toEqual({
      ok: false,
      erreur: 'session-inconnue',
    });
  });

  it('transmet une panne du notificateur', async () => {
    confirmer.mockRejectedValue(new Error('messagerie arrêtée'));

    await expect(service.inscrire('s1', 'a1')).rejects.toThrow('arrêtée');
    expect(await depot.lister()).toHaveLength(1);
  });

  it('libère la place après une annulation', async () => {
    const premiere = await service.inscrire('s1', 'a1');
    if (!premiere.ok) throw new Error('inscription attendue');

    const annulation = await service.annuler(premiere.valeur.id);

    expect(annulation).toMatchObject({
      ok: true,
      valeur: { statut: 'annulee', annuleeLe: '2027-04-01' },
    });
    expect((await service.inscrire('s1', 'a2')).ok).toBe(true);
  });

  it('refuse d’annuler une fois la session commencée', async () => {
    const premiere = await service.inscrire('s1', 'a1');
    if (!premiere.ok) throw new Error('inscription attendue');
    jour = '2027-04-12';

    expect(await service.annuler(premiere.valeur.id)).toEqual({
      ok: false,
      erreur: 'session-commencee',
    });
  });

  it('refuse une annulation inconnue ou répétée', async () => {
    const premiere = await service.inscrire('s1', 'a1');
    if (!premiere.ok) throw new Error('inscription attendue');
    await service.annuler(premiere.valeur.id);

    expect(await service.annuler(premiere.valeur.id)).toMatchObject({
      erreur: 'deja-annulee',
    });
    expect(await service.annuler('absente')).toMatchObject({
      erreur: 'inscription-inconnue',
    });
  });
});
