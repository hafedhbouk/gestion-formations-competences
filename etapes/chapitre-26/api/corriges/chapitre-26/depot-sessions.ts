import type { DepotSessions } from '../../src/sessions/depot-sessions.js';

const session = (id: string, debut: string) => ({
  id,
  formationId: 'git',
  debut,
  fin: debut,
  capacite: 8,
});

// Exercice 2. La formation « git » existe, sans session.
export function verifierDepotSessions(
  creer: () => Promise<DepotSessions>,
): void {
  it('range les sessions par date, sans inscrit', async () => {
    const depot = await creer();
    await depot.ajouter(session('juin', '2027-06-07'));
    await depot.ajouter(session('mars', '2027-03-15'));

    const liste = await depot.listerPourFormation('git');

    expect(liste.map((s) => [s.id, s.inscrits])).toEqual([
      ['mars', 0],
      ['juin', 0],
    ]);
  });

  it('ne mélange pas les formations', async () => {
    const depot = await creer();
    await depot.ajouter(session('juin', '2027-06-07'));

    expect(await depot.listerPourFormation('sql')).toEqual([]);
  });
}
