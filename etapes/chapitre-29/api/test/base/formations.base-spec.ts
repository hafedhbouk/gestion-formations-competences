import { DepotFormationsPrisma } from '../../src/formations/depot-formations-prisma.js';
import { DepotSessionsPrisma } from '../../src/sessions/depot-sessions-prisma.js';
import { lireRemplissage } from '../../src/statistiques/remplissage.js';
import { charger } from '../../src/demonstration/charger.js';
import { JOUR, ouvrirBase, remettreAZero } from './preparation.js';

const requetes: string[] = [];
const base = ouvrirBase((sql) => requetes.push(sql));
const formations = new DepotFormationsPrisma(base);
const sessions = new DepotSessionsPrisma(base);

beforeEach(() => remettreAZero(base));
afterAll(() => base.close());

const docker = {
  titre: 'Docker',
  domaine: 'reseaux',
  dureeHeures: 7,
  presentation: 'Construire et lancer une image.',
} as const;

it('filtre par domaine, dans l’ordre des titres', async () => {
  const trouvees = await formations.lister({
    domaine: 'developpement',
    limite: 50,
  });

  expect(trouvees.map((f) => f.id)).toEqual(['f2', 'f4']);
});

it('parcourt le catalogue page par page', async () => {
  const page1 = await formations.lister({ limite: 3 });
  const page2 = await formations.lister({
    limite: 3,
    apres: page1.at(-1)?.titre,
  });

  expect(page1.map((f) => f.id)).toEqual(['f1', 'f2', 'f5']);
  expect(page2.map((f) => f.id)).toEqual(['f4']);
});

it('refuse le second de deux titres ajoutés au même instant', async () => {
  const ajouts = await Promise.allSettled([
    formations.ajouter({ id: 'd1', ...docker }),
    formations.ajouter({ id: 'd2', ...docker }),
  ]);

  expect(ajouts.map((a) => a.status).toSorted()).toEqual([
    'fulfilled',
    'rejected',
  ]);
  const refus = ajouts.find((a) => a.status === 'rejected');
  expect(refus?.reason).toMatchObject({ motif: 'titre-deja-utilise' });
});

it('compte les inscrits en une seule requête', async () => {
  requetes.length = 0;
  const liste = await sessions.listerPourFormation('f1');

  expect(liste.map((s) => [s.id, s.inscrits])).toEqual([
    ['s1', 2],
    ['s2', 4],
    ['s3', 1],
  ]);
  expect(requetes).toHaveLength(1);
});

it('classe les sessions à venir par remplissage', async () => {
  const lignes = await lireRemplissage(base, JOUR);

  expect(lignes[0]).toEqual({
    id: 's2',
    titre: 'Analyser des données avec SQL',
    debut: '2027-03-31',
    capacite: 5,
    inscrits: 4,
    rang: 1,
  });
  expect(lignes.map((l) => l.rang)).toEqual([1, 2, 2, 4]);
});

it('recharge les données de démonstration sans doublon', async () => {
  await charger(base, JOUR);

  expect(await formations.lister({ limite: 50 })).toHaveLength(4);
});
