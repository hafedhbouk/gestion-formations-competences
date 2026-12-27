import assert from 'node:assert/strict';
import { test } from 'node:test';
import { masquer } from './masquer.ts';

test('masque le courriel, le téléphone, le jeton et l’adresse IP', () => {
  assert.equal(
    masquer(
      '192.0.2.14 amira@centre.example +216 00 000 001 eyJhbGci.eyJzdWIi.abc-1',
    ),
    '[ADRESSE_IP] [COURRIEL] [TELEPHONE] [JETON]',
  );
});
test('laisse passer un nom : la limite de la méthode', () => {
  const plainte = 'Amira Ben Salah, seule absente du 14 mars, conteste.';
  assert.equal(masquer(plainte), plainte);
});
