import { screen } from '@testing-library/react';
import { expect, it } from 'vitest';
import { ouvrir } from '../tests/ouvrir.tsx';

it('place le focus sur le contenu après une navigation', async () => {
  const personne = ouvrir('/');

  await personne.click(screen.getByRole('link', { name: 'Catalogue' }));

  expect(document.activeElement).toBe(screen.getByRole('main'));
  expect(
    screen.getByRole('link', { name: 'Catalogue', current: 'page' }),
  ).toBeDefined();
});
