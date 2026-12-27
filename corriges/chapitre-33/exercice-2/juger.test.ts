import assert from 'node:assert/strict';
import { test } from 'node:test';
import { juger, type Paquet } from './juger.ts';

const maintenant = new Date('2026-12-27T12:00:00Z');
const sain: Paquet = {
  creeLe: '2020-03-07',
  versionDu: '2026-11-02',
  licence: 'MIT',
  script: false,
};
const alertes = (changement: Partial<Paquet>) =>
  juger({ ...sain, ...changement }, ['MIT'], maintenant);

test('ne dit rien d’un paquet établi', () => {
  assert.deepEqual(alertes({}), []);
});
test('signale un nom inventé', () => {
  assert.deepEqual(juger(undefined, ['MIT'], maintenant), [
    'absent du registre',
  ]);
});
test('signale un paquet créé il y a un mois', () => {
  assert.deepEqual(alertes({ creeLe: '2026-11-27' }), ['paquet récent']);
});
test('signale une version de la veille', () => {
  assert.deepEqual(alertes({ versionDu: '2026-12-26' }), ['version récente']);
});
test('signale un paquet abandonné, sans licence ni mise à jour', () => {
  assert.deepEqual(alertes({ versionDu: '2014-10-05', licence: undefined }), [
    'sans mise à jour',
    'licence à examiner',
  ]);
});
test("signale un script d'installation", () => {
  assert.deepEqual(alertes({ script: true }), ["script à l'installation"]);
});
