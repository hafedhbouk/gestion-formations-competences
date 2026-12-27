// @vitest-environment jsdom
import {
  cleanup,
  fireEvent,
  render,
  renderHook,
  act,
  screen,
} from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { FORMATIONS } from '../../../etapes/chapitre-16/interface/src/formations/donnees.ts';
import { Comparateur } from './Comparateur.tsx';
import { type Competence, reduire } from './competences.ts';
import { GestionCompetences } from './GestionCompetences.tsx';
import { ListeSuivies } from './ListeSuivies.tsx';
import { trier } from './tri.ts';
import { usePersistant } from './usePersistant.ts';

beforeEach(() => localStorage.clear());
afterEach(cleanup);

const bouton = (name: string) => screen.getByRole('button', { name });

describe('corrigés du chapitre 16', () => {
  it('2. trie sans modifier la liste reçue', () => {
    const avant = FORMATIONS.map((f) => f.id);
    expect(trier(FORMATIONS, 'duree').map((f) => f.id)).toEqual([
      'f6',
      'f4',
      'f1',
      'f5',
      'f2',
      'f3',
    ]);
    expect(FORMATIONS.map((f) => f.id)).toEqual(avant);
  });

  it('3. relit une préférence et ignore une valeur incorrecte', () => {
    const estTexte = (v: unknown): v is string => typeof v === 'string';
    const { result } = renderHook(() =>
      usePersistant('tri', estTexte, 'titre'),
    );
    act(() => result.current[1]('duree'));
    expect(localStorage.getItem('tri')).toBe('"duree"');

    const suite = renderHook(() => usePersistant('tri', estTexte, 'titre'));
    expect(suite.result.current[0]).toBe('duree');

    localStorage.setItem('tri', '{abc');
    const casse = renderHook(() => usePersistant('tri', estTexte, 'titre'));
    expect(casse.result.current[0]).toBe('titre');
  });

  it('4. applique les règles des compétences', () => {
    const sql: Competence = { id: 'c1', libelle: 'SQL', validee: true };
    expect(
      reduire([sql], { type: 'ajouter', id: 'c2', libelle: ' sql ' }),
    ).toEqual([sql]);
    expect(reduire([sql], { type: 'retirer', id: 'c1' })).toEqual([sql]);

    render(<GestionCompetences />);
    fireEvent.change(screen.getByRole('textbox'), { target: { value: 'Git' } });
    fireEvent.click(bouton('Ajouter'));
    fireEvent.click(screen.getByRole('checkbox', { name: 'Git' }));
    expect(screen.getByRole('status').textContent).toBe('Validées : 1 sur 1');
  });

  it('5. déplace le focus vers la voisine, puis vers le titre', () => {
    render(
      <ListeSuivies
        initiales={[
          { id: 'f1', titre: 'SQL' },
          { id: 'f4', titre: 'Git' },
        ]}
      />,
    );
    fireEvent.click(bouton('Ne plus suivre SQL'));
    expect(document.activeElement).toBe(bouton('Ne plus suivre Git'));
    fireEvent.click(bouton('Ne plus suivre Git'));
    expect(document.activeElement).toBe(screen.getByRole('heading'));
  });

  it('6. compare trois formations au plus', () => {
    render(<Comparateur formations={FORMATIONS} />);
    const cases = screen.getAllByRole<HTMLInputElement>('checkbox');
    for (const c of cases.slice(0, 3)) fireEvent.click(c);
    expect(cases[3]?.disabled).toBe(true);
    expect(screen.getAllByRole('row')).toHaveLength(4);
    fireEvent.click(cases[0]!);
    expect(cases[3]?.disabled).toBe(false);
  });
});
