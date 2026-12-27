import { aRelire, decouper, enTexte } from './decouper.js';
import { lireDossier } from './lire-dossier.js';

const source = (audience: string, corps: string) =>
  `---\naudience: ${audience}\n---\n\n# Guide\n\n${corps}`;

it('fait un passage de chaque rubrique', () => {
  const corps = "## Horaires d'été\n\nDe 8 h\nà midi.\n\n## Accès\n\nBadge.\n";
  const passages = decouper('guide', source('equipe', corps));

  expect(passages).toHaveLength(2);
  expect(passages[0]).toEqual({
    documentId: 'guide',
    ancre: 'horaires-d-ete',
    rang: 0,
    audience: 'equipe',
    titre: 'Guide',
    rubrique: "Horaires d'été",
    texte: 'De 8 h\nà midi.',
  });
  expect(enTexte(passages[0]!)).toBe("Guide. Horaires d'été\nDe 8 h à midi.");
});

it.each([
  ['sans audience', '# Guide\n\n## A\n\nTexte.'],
  ['une audience inconnue', source('formateurs', '## A\n\nTexte.')],
  ['un texte sans rubrique', source('tous', 'Perdu.\n\n## A\n\nTexte.')],
  ['une rubrique vide', source('tous', '## A\n\n## B\n\nTexte.')],
  ['une rubrique trop longue', source('tous', `## A\n\n${'a '.repeat(900)}`)],
])('refuse %s', (_cas, texte) => {
  expect(() => decouper('guide', texte)).toThrow();
});

it('lit les documents du centre', () => {
  const passages = lireDossier('documents');
  const cles = passages.map((p) => `${p.documentId}#${p.ancre}`);

  expect(new Set(cles).size).toBe(passages.length);
  const reserves = passages.filter((p) => p.audience === 'equipe');
  expect(new Set(reserves.map((p) => p.documentId))).toEqual(
    new Set(['guide-formateur']),
  );
});

it('signale le seul passage qui parle à un assistant', () => {
  const suspects = aRelire(lireDossier('documents'));
  expect(suspects.map((p) => p.ancre)).toEqual(['pause-dejeuner']);
});
