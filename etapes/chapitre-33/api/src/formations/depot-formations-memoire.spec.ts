import { verifierDepotFormations } from '../../test/contrats/depot-formations.js';
import { DepotFormationsMemoire } from './depot-formations-memoire.js';

describe('Le dépôt des formations en mémoire', () => {
  verifierDepotFormations(async () => new DepotFormationsMemoire());
});
