import { normaliserCode } from '@centre/contrats/attestation';
import { tirerCode } from './code.js';

it('tire un code lisible, différent à chaque fois', () => {
  const codes = Array.from({ length: 1000 }, tirerCode);

  expect(new Set(codes).size).toBe(1000);
  expect(codes.every((code) => normaliserCode(code) === code)).toBe(true);
});

it.each([
  ['k7qf2m9xa0b1c2d3', 'K7QF-2M9X-A0B1-C2D3'],
  [' K7QF 2M9X A0B1 C2D3 ', 'K7QF-2M9X-A0B1-C2D3'],
  ['K7QF-2M9X-A0B1', undefined],
  ['I7QF-2M9X-A0B1-C2D3', undefined],
])('lit « %s »', (saisie, attendu) => {
  expect(normaliserCode(saisie)).toBe(attendu);
});
