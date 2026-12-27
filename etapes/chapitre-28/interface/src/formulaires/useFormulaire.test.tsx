import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, it } from 'vitest';
import * as z from 'zod';
import { ErreurHttp } from '../api/erreurs.ts';
import { Champ } from '../composants/Champ.tsx';
import { EtatEnvoi } from './EtatEnvoi.tsx';
import { useFormulaire } from './useFormulaire.ts';

const refuser = () =>
  Promise.reject(
    new ErreurHttp(400, {
      motif: 'donnees-invalides',
      message: 'Les données envoyées sont invalides.',
      details: [{ champ: 'titre', message: 'Titre trop court.' }],
    }),
  );

function Exemple() {
  const { erreurs, envoi, soumettre } = useFormulaire(
    z.object({ titre: z.string() }),
    refuser,
  );
  return (
    <form noValidate onSubmit={(e) => void soumettre(e)}>
      <Champ libelle="Titre" name="titre" erreurs={erreurs.titre} />
      <EtatEnvoi envoi={envoi}>Envoyer</EtatEnvoi>
    </form>
  );
}

it('place sous le champ une erreur trouvée par le serveur', async () => {
  render(<Exemple />);

  await userEvent.click(screen.getByRole('button'));

  const champ = await screen.findByRole('textbox', {
    description: 'Titre trop court.',
  });
  expect(document.activeElement).toBe(champ);
});
