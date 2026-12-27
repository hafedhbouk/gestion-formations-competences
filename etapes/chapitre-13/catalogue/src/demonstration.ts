import inscriptionsJson from './donnees/inscriptions.json'
  with { type: 'json' };
import sessionsJson from './donnees/sessions.json' with { type: 'json' };
import { DepotMemoire } from './commun/depot-memoire.ts';
import { lireListe } from './commun/lecture.ts';
import {
  DepotInscriptionsMemoire,
} from './inscriptions/depot-inscriptions-memoire.ts';
import { estInscription } from './inscriptions/gardes.ts';
import { NotificateurConsole } from './inscriptions/notificateur.ts';
import {
  ServiceInscriptions,
} from './inscriptions/service-inscriptions.ts';
import { estSession } from './sessions/gardes.ts';

const service = new ServiceInscriptions(
  new DepotMemoire(lireListe(sessionsJson, estSession)),
  new DepotInscriptionsMemoire(lireListe(inscriptionsJson, estInscription)),
  new NotificateurConsole(),
  () => '2027-04-01',
);

const premiere = await service.inscrire('s3', 'a20');
console.log(premiere.ok ? 'acceptée' : premiere.erreur);

const seconde = await service.inscrire('s3', 'a20');
console.log(seconde.ok ? 'acceptée' : seconde.erreur);

const complete = await service.inscrire('s5', 'a20');
console.log(complete.ok ? 'acceptée' : complete.erreur);

if (premiere.ok) {
  const annulation = await service.annuler(premiere.valeur.id);
  console.log(annulation.ok ? 'annulée' : annulation.erreur);
}
