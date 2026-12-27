import { render, screen } from '@testing-library/react';
import { expect, it } from 'vitest';
import { Champ } from './Champ.tsx';

it('relie le champ à son libellé, à son aide et à son erreur', () => {
  render(<Champ libelle="Nom" aide="Nom de famille" erreurs={['Requis']} />);

  const champ = screen.getByRole('textbox', {
    name: 'Nom',
    description: 'Nom de famille Requis',
  });

  expect(champ.getAttribute('aria-invalid')).toBe('true');
});
