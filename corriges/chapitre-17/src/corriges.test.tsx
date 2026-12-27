// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, expect, test, vi } from 'vitest';
import { FormulaireInscription } from '../../../etapes/chapitre-17/interface/src/inscriptions/FormulaireInscription.tsx';
import { SESSIONS_SQL } from '../../../etapes/chapitre-17/interface/src/sessions/donnees.ts';
import { ChoixCompetences } from './ChoixCompetences.tsx';
import { CorrectionProgressive } from './CorrectionProgressive.tsx';
import { telephoneFacultatif } from './telephone.ts';

afterEach(cleanup);
const cliquer = (nom: string) =>
  fireEvent.click(screen.getByRole('button', { name: nom }));
const saisir = (libelle: string, value: string) =>
  fireEvent.change(screen.getByLabelText(libelle), { target: { value } });

test('exercice 2 : le téléphone est facultatif', () => {
  expect(telephoneFacultatif.parse('')).toBeUndefined();
  expect(telephoneFacultatif.parse('  ')).toBeUndefined();
  expect(telephoneFacultatif.parse('00 00.00-01')).toBe('00000001');
  expect(telephoneFacultatif.safeParse('123').success).toBe(false);
  expect(telephoneFacultatif.safeParse('abcdefgh').success).toBe(false);
});

test('exercice 3 : toutes les cases sont lues', () => {
  const enregistrer = vi.fn();
  render(<ChoixCompetences enregistrer={enregistrer} />);
  cliquer('Enregistrer');
  expect(screen.getByRole('alert').textContent).toContain('au moins une');
  fireEvent.click(screen.getByLabelText('Écrire une requête'));
  fireEvent.click(screen.getByLabelText('Lire un plan'));
  cliquer('Enregistrer');
  expect(enregistrer).toHaveBeenCalledExactlyOnceWith(['c1', 'c3']);
  fireEvent.click(screen.getByLabelText('Joindre des tables'));
  cliquer('Enregistrer');
  expect(screen.getByRole('alert').textContent).toContain('deux');
});

test('exercice 4 : une erreur corrigée disparaît, sans alerte précoce', () => {
  render(<CorrectionProgressive />);
  fireEvent.blur(screen.getByLabelText('nom'));
  expect(screen.queryByText('Indiquez votre nom.')).toBeNull();
  cliquer('Envoyer');
  saisir('nom', 'Trabelsi');
  expect(screen.queryByText('Indiquez votre nom.')).not.toBeNull();
  fireEvent.blur(screen.getByLabelText('nom'));
  expect(screen.queryByText('Indiquez votre nom.')).toBeNull();
  expect(screen.queryByText('Adresse incorrecte.')).not.toBeNull();
});

test('projet : deux envois rapprochés ne font qu’une demande', async () => {
  const envoyer = vi.fn(async () => ({ ok: true, message: 'Merci.' }));
  render(<FormulaireInscription sessions={SESSIONS_SQL} envoyer={envoyer} />);
  fireEvent.click(screen.getAllByRole('radio')[1]!);
  saisir('Prénom', 'Amina');
  saisir('Nom', 'Trabelsi');
  saisir('Adresse électronique', ' amina@exemple.example ');
  cliquer('Demander une place');
  cliquer('Envoi en cours…');
  await screen.findByText('Merci.');
  expect(envoyer).toHaveBeenCalledExactlyOnceWith({
    sessionId: 's3',
    prenom: 'Amina',
    nom: 'Trabelsi',
    courriel: 'amina@exemple.example',
    objectif: '',
  });
});
