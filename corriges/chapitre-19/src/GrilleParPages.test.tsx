import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router';
import { expect, it } from 'vitest';
import type { Formation } from '../../../etapes/chapitre-19/interface/src/formations/formation.ts';
import { FournisseurSuivies } from '../../../etapes/chapitre-19/interface/src/suivies/FournisseurSuivies.tsx';
import { GrilleParPages } from './GrilleParPages.tsx';

const FORMATIONS = Array.from({ length: 30 }, (_, i): Formation => ({
  id: `f${i + 1}`,
  titre: `Formation ${i + 1}`,
  domaine: 'donnees',
  dureeHeures: 7,
  presentation: 'Essai.',
}));

it('affiche la suite et y place le focus', async () => {
  render(
    <MemoryRouter>
      <FournisseurSuivies>
        <GrilleParPages formations={FORMATIONS} />
      </FournisseurSuivies>
    </MemoryRouter>,
  );
  expect(screen.getAllByRole('article')).toHaveLength(24);

  await userEvent.click(screen.getByRole('button', { name: /Afficher plus/ }));

  expect(screen.getAllByRole('article')).toHaveLength(30);
  expect(document.activeElement?.textContent).toContain('Formation 25');
  expect(screen.queryByRole('button', { name: /Afficher plus/ })).toBeNull();
});
