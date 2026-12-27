import { DepotFormationsMemoire } from './depot-formations-memoire.js';
import { FormationsService } from './formations.service.js';

const sql = {
  titre: 'Analyser des données avec SQL',
  domaine: 'donnees',
  dureeHeures: 14,
  presentation: 'Interroger une base.',
} as const;

describe('FormationsService', () => {
  it('attribue un identifiant à la formation créée', async () => {
    const service = new FormationsService(new DepotFormationsMemoire());

    const creee = await service.creer(sql);

    expect(creee).toMatchObject(sql);
    expect(await service.trouver(creee.id)).toEqual(creee);
  });

  it('ne liste que le domaine demandé', async () => {
    const service = new FormationsService(new DepotFormationsMemoire());
    await service.creer(sql);

    expect(
      await service.lister({ domaine: 'donnees', limite: 50 }),
    ).toHaveLength(1);
    expect(
      await service.lister({ domaine: 'reseaux', limite: 50 }),
    ).toHaveLength(0);
  });

  it('refuse deux formations de même titre', async () => {
    const service = new FormationsService(new DepotFormationsMemoire());
    await service.creer(sql);

    await expect(service.creer(sql)).rejects.toMatchObject({
      motif: 'titre-deja-utilise',
    });
  });
});
