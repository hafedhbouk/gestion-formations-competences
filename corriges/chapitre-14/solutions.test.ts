// @vitest-environment jsdom
import { describe, expect, it } from 'vitest';
import { DepotMemoire } from '../../etapes/chapitre-14/catalogue/src/commun/depot-memoire.ts';
import { DepotInscriptionsMemoire } from '../../etapes/chapitre-14/catalogue/src/inscriptions/depot-inscriptions-memoire.ts';
import { ServiceInscriptions } from '../../etapes/chapitre-14/catalogue/src/inscriptions/service-inscriptions.ts';
import { trouver } from '../../etapes/chapitre-14/catalogue/src/page/elements.ts';
import { estSession } from '../../etapes/chapitre-14/catalogue/src/sessions/gardes.ts';
import { calc } from '../../demos/chapitre-14/assiduite.ts';
import {
  afficherTaux,
  filtrer,
  joursDeSession,
  type MessageEnAttente,
  NotificateurFiable,
  type Presence,
  tauxAssiduite,
} from './solutions.ts';

const session = {
  id: 's1',
  formationId: 'f1',
  debut: '2027-04-12',
  fin: '2027-04-13',
  capacite: 12,
};

describe('exercice 1, estSession', () => {
  it('accepte une session, avec ou sans formateur', () => {
    expect(estSession(session)).toBe(true);
    expect(estSession({ ...session, formateurId: 'u2' })).toBe(true);
  });

  it.each([
    ['null', null],
    ['un texte', 's1'],
    ['une capacité nulle', { ...session, capacite: 0 }],
    ['une capacité à virgule', { ...session, capacite: 1.5 }],
    ['une capacité écrite', { ...session, capacite: '12' }],
    ['un formateur numérique', { ...session, formateurId: 2 }],
    ['une date absente', { ...session, debut: undefined }],
  ])('refuse %s', (_, valeur) => {
    expect(estSession(valeur)).toBe(false);
  });
});

describe('exercice 2, joursDeSession', () => {
  it.each([
    ['2027-04-12', '2027-04-12', 1],
    ['2027-04-12', '2027-04-13', 2],
    ['2027-03-27', '2027-03-29', 3],
  ])('du %s au %s : %i', (debut, fin, attendu) => {
    expect(joursDeSession(debut, fin)).toBe(attendu);
  });
});

describe('exercice 3, assiduité', () => {
  const p = (present: boolean, justifiee?: boolean): Presence => ({
    jour: '2027-04-12',
    present,
    ...(justifiee === undefined ? {} : { justifiee }),
  });

  it.each([
    ['aucune séance', [], '-'],
    ['toujours présent', [p(true), p(true)], '100 %'],
    ['une absence', [p(true), p(false)], '50 %'],
    ['une absence justifiée', [p(true), p(false, true)], '100 %'],
    ['uniquement justifiée', [p(false, true)], '-'],
    ['deux sur trois', [p(true), p(true), p(false)], '67 %'],
  ])('%s', (_, presences, attendu) => {
    const ancienne = presences.map((x) => ({
      d: x.jour,
      ok: x.present,
      ...(x.justifiee === undefined ? {} : { j: x.justifiee }),
    }));
    expect(calc(ancienne)).toBe(attendu);
    expect(afficherTaux(tauxAssiduite(presences))).toBe(attendu);
  });
});

describe('exercice 4, filtre', () => {
  it('ignore les accents et la casse', () => {
    document.body.innerHTML = `<input><p></p><ul>
      <li><h2>Analyser des données</h2></li><li><h2>Git</h2></li></ul>`;
    const champ = trouver(document, 'input', HTMLInputElement);
    const message = trouver(document, 'p', HTMLParagraphElement);
    filtrer(champ, trouver(document, 'ul', HTMLUListElement), message);

    champ.value = 'DONNEES';
    champ.dispatchEvent(new Event('input'));

    const visibles = [...document.querySelectorAll('li')].map((l) => !l.hidden);
    expect(visibles).toEqual([true, false]);
    expect(message.textContent).toBe('Sessions affichées : 1');
  });
});

describe('exercice 5, messagerie arrêtée', () => {
  it('garde l’inscription et le message à renvoyer', async () => {
    const enAttente = new DepotMemoire<MessageEnAttente>();
    const panne = { confirmer: () => Promise.reject(new Error('arrêtée')) };
    const service = new ServiceInscriptions(
      new DepotMemoire([session]),
      new DepotInscriptionsMemoire(),
      new NotificateurFiable(panne, enAttente),
      () => '2027-04-01',
    );

    const resultat = await service.inscrire('s1', 'a1');

    expect(resultat.ok).toBe(true);
    expect(await enAttente.lister()).toHaveLength(1);
  });
});
