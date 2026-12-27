import { DepotSessionsPrisma } from '../../src/sessions/depot-sessions-prisma.js';
import {
  JOUR,
  ouvrirBase,
  remettreAZero,
} from '../../test/base/preparation.js';
import { annuler } from './annulation.js';
import { listerInscrits } from './inscrits.js';
import { listerSansSession } from './sans-session.js';

const requetes: string[] = [];
const base = ouvrirBase((sql) => requetes.push(sql));

beforeEach(async () => {
  await remettreAZero(base);
  requetes.length = 0;
});
afterAll(() => base.close());

it('exercice 1 : trouve les formations sans session à venir', async () => {
  const formations = await listerSansSession(base, JOUR);

  expect(formations.map((f) => f.id)).toEqual(['f2']);
  expect(requetes).toHaveLength(1);
  expect(requetes[0]).toContain('NOT EXISTS');
});

it('exercice 3 : lit les inscrits et leur nom en une requête', async () => {
  const inscrits = await listerInscrits(base, 's5');

  expect(inscrits).toEqual([
    {
      id: 'i6',
      inscriteLe: expect.any(Date),
      apprenant: { id: 'a2', nom: 'Bilal Gharbi' },
    },
  ]);
  expect(requetes).toHaveLength(1);
  expect(requetes[0]).not.toContain('courriel');
});

it('exercice 4 : annule une fois et libère la place', async () => {
  expect(await annuler(base, 'i1', JOUR)).toBe('annulee');
  expect(await annuler(base, 'i1', JOUR)).toBe('deja-annulee');
  expect(await annuler(base, 'i99', JOUR)).toBe('inconnue');

  const sessions = await new DepotSessionsPrisma(base).listerPourFormation(
    'f1',
  );
  expect(sessions.find((s) => s.id === 's2')?.inscrits).toBe(3);
});

it('exercice 4 : refuse une annulation le jour du début', async () => {
  expect(await annuler(base, 'i1', '2027-03-31')).toBe('trop-tard');
});
