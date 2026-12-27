import assert from 'node:assert/strict';
import { deciderInscription } from '../../etapes/chapitre-11/catalogue/src/inscriptions.ts';
import {
  estFormation, estInscription, estSession,
} from '../../etapes/chapitre-11/catalogue/src/lecture.ts';
import type {
  Inscription, Session,
} from '../../etapes/chapitre-11/catalogue/src/modele.ts';
import { decrire } from './attente.ts';
import {
  deciderValidation, lireCapacite, trouverFormation,
} from './solutions.ts';

const session: Session = {
  id: 's1', formationId: 'f1', debut: '2027-04-12', fin: '2027-04-13',
  capacite: 1, formateurId: 'u2',
};
const active: Inscription = {
  id: 'i1', sessionId: 's1', apprenantId: 'a1', statut: 'active',
};
const annulee: Inscription = {
  ...active, statut: 'annulee', annuleeLe: '2027-04-01',
};

// Les quatre issues d'une demande d'inscription
const decider = (
  liste: Inscription[], personne: string, jour = '2027-04-01',
) => deciderInscription(session, liste, personne, jour);
assert.deepEqual(decider([], 'a1'), { acceptee: true });
assert.deepEqual(decider([annulee], 'a1'), { acceptee: true });
assert.deepEqual(decider([active], 'a1'), {
  acceptee: false, motif: 'deja-inscrit',
});
assert.deepEqual(decider([active], 'a2'), {
  acceptee: false, motif: 'session-complete',
});
assert.deepEqual(decider([], 'a1', '2027-04-12'), {
  acceptee: false, motif: 'session-commencee',
});

// Les données refusées
assert.equal(estSession({ ...session, capacite: 0 }), false);
assert.equal(estSession(null), false);
assert.equal(estInscription({ ...active, statut: 'annulee' }), false);
assert.equal(estFormation({
  id: 'f1', titre: 'SQL', domaine: 'toString', dureeHeures: 14,
}), false);

assert.equal(trouverFormation([], 'f1'), undefined);
assert.equal(lireCapacite('12'), 12);
for (const v of ['', ' ', '0', '1.5', 'douze', 12, null]) {
  assert.equal(lireCapacite(v), undefined);
}
assert.equal(decrire({
  id: 'i2', sessionId: 's1', apprenantId: 'a2',
  statut: 'en-attente', rang: 2,
}), 'En attente, rang 2');

const visees = [{ formationId: 'f1', competenceId: 'c1' }];
const demande = {
  session, inscription: active, competenceId: 'c1', formateurId: 'u2',
};
assert.deepEqual(deciderValidation(demande, visees, '2027-04-14'), {
  acceptee: true,
});
assert.deepEqual(deciderValidation(demande, visees, '2027-04-13'), {
  acceptee: false, motif: 'session-non-terminee',
});
assert.deepEqual(
  deciderValidation(
    { ...demande, inscription: annulee }, visees, '2027-04-14',
  ),
  { acceptee: false, motif: 'inscription-annulee' },
);
assert.deepEqual(
  deciderValidation({ ...demande, formateurId: 'u3' }, visees, '2027-04-14'),
  { acceptee: false, motif: 'hors-cadre' },
);
console.log('Solutions vérifiées.');
