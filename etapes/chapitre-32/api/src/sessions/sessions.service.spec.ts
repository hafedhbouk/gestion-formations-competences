import { DepotFormationsMemoire } from '../formations/depot-formations-memoire.js';
import { FormationsService } from '../formations/formations.service.js';
import { DepotSessionsMemoire } from './depot-sessions-memoire.js';
import { SessionsService } from './sessions.service.js';

const GIT = {
  id: 'git',
  titre: 'Git',
  domaine: 'developpement',
  dureeHeures: 7,
  presentation: 'Enregistrer son travail.',
} as const;
const juin = { debut: '2027-06-07', fin: '2027-06-08', capacite: 12 };

function preparer() {
  const depot = new DepotSessionsMemoire();
  const formations = new FormationsService(new DepotFormationsMemoire([GIT]));
  return { depot, service: new SessionsService(formations, depot) };
}

it('ouvre une session dont toutes les places sont libres', async () => {
  const { depot, service } = preparer();

  const ouverte = await service.ouvrir('git', juin);

  expect(ouverte).toMatchObject({ ...juin, placesRestantes: 12 });
  expect(await depot.listerPourFormation('git')).toHaveLength(1);
});

it('n’enregistre rien pour une formation inconnue', async () => {
  const { depot, service } = preparer();

  await expect(service.ouvrir('absente', juin)).rejects.toMatchObject({
    motif: 'formation-inconnue',
  });
  expect(await depot.listerPourFormation('absente')).toHaveLength(0);
});
