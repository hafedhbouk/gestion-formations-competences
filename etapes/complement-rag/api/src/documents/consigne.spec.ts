import { schemaRedaction, verifier } from './consigne.js';
import type { PassageTrouve } from './passages.service.js';

const passage = (texte: string): PassageTrouve => ({
  documentId: 'guide',
  ancre: 'a',
  titre: 'Guide',
  rubrique: 'A',
  texte,
  distance: 0.2,
});
const PASSAGES = [
  passage("L'accueil ferme entre 12 h\net 13 h."),
  passage('Le repas coûte 8 dinars.'),
];
const rediger = (reponse: string, passage: number, extrait: string) => ({
  trouve: true,
  reponse,
  extraits: [{ passage, extrait }],
});

it('retient le passage dont l’extrait est exact', () => {
  const redaction = rediger(
    'De midi à 13 h.',
    1,
    'l’accueil ferme entre 12 h et 13 h',
  );
  expect(verifier(redaction, PASSAGES)).toEqual([PASSAGES[0]]);
});

it.each([
  ['un extrait inventé', rediger('Gratuit.', 2, 'Le repas est offert.')],
  ['un mauvais numéro', rediger('8 dinars.', 1, 'Le repas coûte 8 dinars.')],
  ['un numéro inconnu', rediger('8 dinars.', 9, 'Le repas coûte 8 dinars.')],
  ['un extrait trop court', rediger('Oui.', 2, 'Le repas')],
  ['une réponse vide', rediger(' ', 2, 'Le repas coûte 8 dinars.')],
  ['une adresse', rediger('Voir a@b.example.', 2, 'Le repas coûte 8 dinars.')],
])('écarte %s', (_cas, redaction) => {
  expect(verifier(redaction, PASSAGES)).toEqual([]);
});

it('demande les extraits avant le verdict et la réponse', () => {
  expect(Object.keys(schemaRedaction.shape)).toEqual([
    'extraits',
    'trouve',
    'reponse',
  ]);
});
