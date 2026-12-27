import type { DepotFormations } from '../../src/formations/depot-formations.js';
import type { Formation } from '../../src/formations/formation.js';

const formation = (id: string, titre: string): Formation => ({
  id,
  titre,
  domaine: 'developpement',
  dureeHeures: 7,
  presentation: 'Une formation.',
});

// Les mêmes attentes pour toute réalisation du dépôt, fournie vide.
export function verifierDepotFormations(
  creer: () => Promise<DepotFormations>,
): void {
  let depot: DepotFormations;

  beforeEach(async () => {
    depot = await creer();
  });

  it('retrouve ce qui a été ajouté', async () => {
    await depot.ajouter(formation('g', 'Git'));

    expect(await depot.trouver('g')).toEqual(formation('g', 'Git'));
    expect(await depot.trouver('absente')).toBeUndefined();
  });

  it('refuse un titre déjà pris', async () => {
    await depot.ajouter(formation('g1', 'Git'));

    await expect(depot.ajouter(formation('g2', 'Git'))).rejects.toMatchObject({
      motif: 'titre-deja-utilise',
    });
  });

  it('classe et pagine les titres comme un dictionnaire', async () => {
    for (const titre of ['Zod', 'Écrire un test', 'docker', 'Git']) {
      await depot.ajouter(formation(titre, titre));
    }

    const page1 = await depot.lister({ limite: 2 });
    const page2 = await depot.lister({ limite: 2, apres: page1[1]?.titre });

    const titres = [...page1, ...page2].map((f) => f.titre);
    expect(titres).toEqual(['docker', 'Écrire un test', 'Git', 'Zod']);
  });
}
