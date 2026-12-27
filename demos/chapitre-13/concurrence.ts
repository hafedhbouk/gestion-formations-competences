import {
  DepotMemoire,
} from '../../etapes/chapitre-13/catalogue/src/commun/depot-memoire.ts';
import {
  DepotInscriptionsMemoire,
} from '../../etapes/chapitre-13/catalogue/src/inscriptions/depot-inscriptions-memoire.ts';
import {
  ServiceInscriptions,
} from '../../etapes/chapitre-13/catalogue/src/inscriptions/service-inscriptions.ts';

const service = new ServiceInscriptions(
  new DepotMemoire([{
    id: 's1', formationId: 'f1', debut: '2027-04-12', fin: '2027-04-13',
    capacite: 1,
  }]),
  new DepotInscriptionsMemoire(),
  { confirmer: async () => {} },
  () => '2027-04-01',
);

const resultats = await Promise.all([
  service.inscrire('s1', 'a1'),
  service.inscrire('s1', 'a2'),
]);
console.log(resultats.map((resultat) => resultat.ok));
