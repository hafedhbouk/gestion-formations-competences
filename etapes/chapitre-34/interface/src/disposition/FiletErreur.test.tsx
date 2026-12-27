import { render, screen } from '@testing-library/react';
import { expect, it, vi } from 'vitest';
import { FiletErreur } from './FiletErreur.tsx';

function Defaillant(): never {
  throw new Error('défaut simulé');
}

it('remplace seulement la partie défaillante', () => {
  // React écrit l'erreur dans la console : on évite ce bruit ici.
  const console = vi.spyOn(globalThis.console, 'error');
  console.mockImplementation(() => {});

  render(
    <>
      <p>Menu</p>
      <FiletErreur>
        <Defaillant />
      </FiletErreur>
    </>,
  );

  expect(screen.getByText('Menu')).toBeDefined();
  expect(screen.getByRole('alert').textContent).toContain('un problème');
  console.mockRestore();
});
