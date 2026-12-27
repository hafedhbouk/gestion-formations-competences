import { hacher, verifier } from './mot-de-passe.js';

const PHRASE = 'quatre mots choisis au hasard';

it('reconnaît le mot de passe et refuse les autres', async () => {
  const empreinte = await hacher(PHRASE);

  expect(empreinte).toMatch(/^\$argon2id\$v=19\$m=19456,t=2,p=1\$/);
  expect(await verifier(PHRASE, empreinte)).toBe(true);
  expect(await verifier(`${PHRASE} `, empreinte)).toBe(false);
  expect(await verifier(PHRASE, 'abimee')).toBe(false);
});

it('donne deux empreintes différentes au même mot de passe', async () => {
  expect(await hacher(PHRASE)).not.toBe(await hacher(PHRASE));
});
