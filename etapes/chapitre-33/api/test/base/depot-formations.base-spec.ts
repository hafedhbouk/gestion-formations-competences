import { DepotFormationsPrisma } from '../../src/formations/depot-formations-prisma.js';
import { verifierDepotFormations } from '../contrats/depot-formations.js';
import { ouvrirBase, vider } from './preparation.js';

describe('Le dépôt des formations dans PostgreSQL', () => {
  const base = ouvrirBase();
  afterAll(() => base.close());

  verifierDepotFormations(async () => {
    await vider(base);
    return new DepotFormationsPrisma(base);
  });
});
