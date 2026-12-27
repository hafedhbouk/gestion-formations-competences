import assert from 'node:assert/strict';
import { DepotMemoire } from '../../etapes/chapitre-12/catalogue/src/commun/depot-memoire.ts';
import type {
  Formation,
} from '../../etapes/chapitre-12/catalogue/src/formations/formation.ts';
import {
  DepotInscriptionsMemoire,
} from '../../etapes/chapitre-12/catalogue/src/inscriptions/depot-inscriptions-memoire.ts';
import {
  ServiceInscriptions,
} from '../../etapes/chapitre-12/catalogue/src/inscriptions/service-inscriptions.ts';
import type { Session } from '../../etapes/chapitre-12/catalogue/src/sessions/session.ts';
import {
  DepotInscriptionsHistorise, NotificateurMemoire, NotificateurMultiple,
  paginer, PlanDeFormation, trierPar,
} from './solutions.ts';

const sql: Formation = {
  id: 'f1', titre: 'SQL', domaine: 'donnees', dureeHeures: 14,
};
const git: Formation = {
  id: 'f4', titre: 'Git', domaine: 'developpement', dureeHeures: 7,
};
const session: Session = {
  id: 's1', formationId: 'f1', debut: '2027-04-12', fin: '2027-04-13',
  capacite: 1,
};

// Exercice 1
const plan = new PlanDeFormation(20);
assert.equal(plan.ajouter(sql), true);
assert.equal(plan.ajouter(sql), false);
assert.equal(plan.ajouter(git), false);
const premiere = plan.formations[0];
if (premiere) premiere.dureeHeures = 0;
assert.equal(plan.heures, 14);
assert.throws(() => new PlanDeFormation(0), RangeError);

// Exercice 3
assert.deepEqual(paginer([1, 2, 3, 4, 5], 3, 2), {
  elements: [5], numero: 3, pages: 3, total: 5,
});
assert.equal(paginer([1, 2], 9, 2).numero, 1);
assert.deepEqual(paginer([], 1, 10).elements, []);

// Exercice 4
assert.deepEqual(trierPar([sql, git], 'titre'), [git, sql]);
assert.deepEqual(trierPar([sql, git], 'dureeHeures'), [git, sql]);

// Exercices 5 et 6, avec le service du projet
const messages = new NotificateurMemoire();
const depot = new DepotInscriptionsHistorise(new DepotInscriptionsMemoire());
let jour = '2027-04-01';
const service = new ServiceInscriptions(
  new DepotMemoire([session]),
  depot,
  new NotificateurMultiple([messages, messages]),
  () => jour,
);

assert.deepEqual(service.inscrire('absente', 'a1'), {
  ok: false, erreur: 'session-inconnue',
});
const accord = service.inscrire('s1', 'a1');
assert.ok(accord.ok);
assert.equal(messages.messages.length, 2);
assert.deepEqual(service.inscrire('s1', 'a1'), {
  ok: false, erreur: 'deja-inscrit',
});
assert.deepEqual(service.inscrire('s1', 'a2'), {
  ok: false, erreur: 'session-complete',
});

// Une modification extérieure ne change pas le dépôt
const lue = depot.trouver(accord.valeur.id);
if (lue) lue.apprenantId = 'a9';
assert.equal(depot.trouver(accord.valeur.id)?.apprenantId, 'a1');

assert.equal(service.annuler(accord.valeur.id).ok, true);
assert.deepEqual(service.annuler(accord.valeur.id), {
  ok: false, erreur: 'deja-annulee',
});
assert.deepEqual(
  depot.historique(accord.valeur.id).map((v) => v.statut),
  ['active', 'annulee'],
);

const retour = service.inscrire('s1', 'a2');
assert.ok(retour.ok);
jour = '2027-04-12';
assert.deepEqual(service.annuler(retour.valeur.id), {
  ok: false, erreur: 'session-commencee',
});
assert.deepEqual(service.annuler('absente'), {
  ok: false, erreur: 'inscription-inconnue',
});
console.log('Solutions vérifiées.');
