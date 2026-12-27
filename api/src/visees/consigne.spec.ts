import { lireElements, verifierLibelle } from './consigne.js';

describe('lireElements', () => {
  it('ne rend que les éléments terminés', () => {
    expect(lireElements('{"compet')).toEqual([]);
    expect(lireElements('{"competences": ["Lire un plan", "Écr')).toEqual([
      'Lire un plan',
    ]);
  });

  it('ne se laisse pas tromper par un guillemet échappé', () => {
    expect(lireElements(String.raw`{"c":["Dire \"non\""]}`)).toEqual([
      'Dire "non"',
    ]);
    expect(lireElements(String.raw`{"c":["Dire \"`)).toEqual([]);
  });
});

describe('verifierLibelle', () => {
  it.each([
    'Écrire une requête avec jointure',
    "S'exprimer devant un groupe",
    'Mettre en page un document',
  ])('accepte « %s »', (libelle) => {
    expect(verifierLibelle(libelle)).toBe(libelle);
  });

  it('corrige la majuscule et le point final', () => {
    expect(verifierLibelle('lire un plan.')).toBe('Lire un plan');
  });

  it.each([
    'Maîtrise de SQL',
    'Lire https://piege.example',
    'Écrire <b>gras</b>',
    `Lire ${'très '.repeat(30)}vite`,
  ])('écarte « %s »', (texte) => {
    expect(verifierLibelle(texte)).toBeUndefined();
  });
});
